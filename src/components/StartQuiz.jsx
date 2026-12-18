// React hooks and reusable components used by the quiz page.
import { useEffect, useRef, useState } from "react";
import SiderBar from "./Aside";
import ProgressBar from "./ProgressBar";
import { ContextProvider } from "../Context/ContextApi";
import { fetch_records } from "../api/FetchApi";
import Result from "./Result";
import Header from "./conf/Header";
import { useParams } from "react-router-dom";
import { Auth_login } from "../Context/LoginContent";
import { errorAlert } from "./AlertComponent/Alert";

function StartQuiz() {
  // Authentication, quiz state, and the currently displayed question.
  const authenticate = Auth_login();
  const { state, dispatch } = ContextProvider();

  // const currentQuestion =  state.questions[state.currentQuestion] || 0;
  // const isLastQuestion = state.currentQuestion === state.questions.length - 1

  const questions = Array.isArray(state.questions) ? state.questions : [];
  const currentQuestion = questions[state.currentQuestion];
  const isLastQuestion =
    questions.length > 0 && state.currentQuestion === questions.length - 1;
  const saveQueue = useRef(Promise.resolve());
  const pendingSaves = useRef(new Set());
  const attemptIdRef = useRef(null);
  const attemptCreatedRef = useRef(false);
  const attemptCreatePromise = useRef(null);
  const draftRef = useRef(null);

  // UI state tracks loading, saving, submission, and save errors.
  const [isReady, setIsReady] = useState(false);
  const [pendingSaveCount, setPendingSaveCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Route, API, and browser-storage identifiers for the active quiz.
  const { subjectID } = useParams();

  let QUIZ_ID = subjectID;
  const EXAM_URL = "/api/startquiz";
  const ATTEMPT_URL = "/api/attempts";

  const ATTEMPT_STORAGE_KEY = `quiz-attempt:${QUIZ_ID}`;
  const DRAFT_STORAGE_KEY = `quiz-draft:${QUIZ_ID}`;

  // Fetches a new quiz attempt when no saved or server attempt is available.
  async function fetchdata() {
    try {
      const examRequest = await fetch_records(
        `${EXAM_URL}/${subjectID}`,
        {
          method: "GET",
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      );

      if (!examRequest.ok) {
        const check = await examRequest.json();

        if (check.status === "expired" || check.status === "submitted" || examRequest.status === 409) {
          const payload = {
            answers: {},
            question: [],
            Result: check.result || {},
            currentQuestion: 0,
            isCompleted: true,
            timeLeft: 0,
          };
          dispatch({
            type: "COMPLETED",
            payload: payload,
          });
          setIsReady(true);
          return null;
        }
        throw new Error("failed to load exams");
      }
      const responses = await examRequest.json();
      dispatch({
        type: "START_QUIZ",
        payload: responses.attempt,
        timer: responses.timeLeft,
      });
      setIsReady(true);

      return responses.attempt;
    } catch (error) {
      setSaveError(`Could not load the quiz: ${error.message}`);
      return null;
    }
  }

  // Saves a recovery copy of answers and progress in localStorage.
  function persistDraft(draft) {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch (error) {
      setSaveError(`Could not save the local recovery copy: ${error.message}`);
    }
  }

  // Confirms that the attempt exists before sending answer updates.
  async function ensureAttemptExists() {
    if (attemptCreatedRef.current) return Promise.resolve();
    if (!attemptCreatePromise.current) {
      attemptCreatePromise.current = fetch_records(
        `/api/attempts/${attemptIdRef.current}`,
        {
          method: "GET",
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              `Could not open the quiz attempt (${response.status}).`,
            );
          }

          attemptCreatedRef.current = true;
        })

        .catch((error) => {
          attemptCreatePromise.current = null;
          throw error;
        });
    }
    return attemptCreatePromise.current;
  }

  // Queues an answer update, tracks revisions, and handles save failures.
  function saveAnswer(questionId, answers) {
    const draft = draftRef.current;

    const version = (draft.revisions[questionId] || 0) + 1;
    draft.revisions[questionId] = version;
    draft.answers[questionId] = answers;
    draft.pendingAnswers[questionId] = { answers, version };
    persistDraft(draft);

    const request = saveQueue.current.then(async () => {
      await ensureAttemptExists();

      const response = await fetch_records(
        `${ATTEMPT_URL}/${encodeURIComponent(attemptIdRef.current)}/answers`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            selectedAnswers: answers,
            revision: version,
            questionID: questionId,
          }),
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      );

      if (!response.ok) {
        throw new Error(`Saving the answer failed (${response.status}).`);
      }
    });

    saveQueue.current = request.catch(() => {});
    pendingSaves.current.add(request);
    setPendingSaveCount(pendingSaves.current.size);

    request
      .then(
        () => {
          const latestDraft = draftRef.current;
          if (latestDraft.pendingAnswers[questionId]?.version === version) {
            delete latestDraft.pendingAnswers[questionId];
            persistDraft(latestDraft);
            if (Object.keys(latestDraft.pendingAnswers).length === 0) {
              setSaveError("");
            }
          }
        },
        (error) => {
          setSaveError(error.message);
        },
      )
      .then(() => {
        pendingSaves.current.delete(request);
        setPendingSaveCount(pendingSaves.current.size);
      });

    return request;
  }

  // Restores an attempt on mount and merges server answers with local pending answers.
  useEffect(() => {
    let cancelled = false;
    let quizAttempt = null;

    async function restoreAttempt() {
      try {
        const savedDraftText = localStorage.getItem(DRAFT_STORAGE_KEY);
        const savedDraft = savedDraftText ? JSON.parse(savedDraftText) : {};
        let attemptId =
          savedDraft.attemptId ||
          localStorage.getItem(ATTEMPT_STORAGE_KEY) ||
          state.records?._id ||
          null;

        if (!attemptId) {
          quizAttempt = await fetchdata();
          attemptId = quizAttempt?._id;
        }

        if (!attemptId) {
          throw new Error("Could not determine the quiz attempt.");
        }

        attemptIdRef.current = attemptId;
        localStorage.setItem(ATTEMPT_STORAGE_KEY, attemptId);

        const draft = {
          attemptId,
          answers: savedDraft.answers || {},
          pendingAnswers: savedDraft.pendingAnswers || {},
          revisions: savedDraft.revisions || {},
          currentQuestion: savedDraft.currentQuestion || 0,
        };
        draftRef.current = draft;

        // await ensureAttemptExists();
        const response = await fetch_records(
          `${ATTEMPT_URL}/${encodeURIComponent(attemptId)}`,
          { method: "GET" },
          authenticate.dispatch,
          authenticate.state.accessToken,
        );

        if (!response.ok) {
          throw new Error(
            `Could not restore the quiz attempt (${response.status}).`,
          );
        }

        const payload = await response.json();


        const attempt = payload?.attempt ?? payload;
        quizAttempt = attempt;

        if (!attempt || !Array.isArray(attempt.questions)) {
          throw new Error("The server returned an invalid quiz attempt.");
        }

        const isCompleted =
     
          attempt.status === "expired" ||
          attempt.status === "submitted";

        const serverAnswers =
          Object.fromEntries(
                attempt.questions
                  .filter(
                    (question) =>
                      Array.isArray(question.selectedAnswers) &&
                      question.selectedAnswers.length > 0,
                  )
                  .map((question) => [
                    question.questionID,
                    question.selectedAnswers,
                  ]),
              );

        const pendingAnswers = isCompleted
          ? {}
          : Object.fromEntries(
              Object.entries(draft.pendingAnswers).map(([questionId, item]) => [
                questionId,
                item.answers,
              ]),
            );

        const answers = { ...serverAnswers, ...pendingAnswers };

        const questionCount =
          quizAttempt?.questions?.length ?? state.questions.length;
        const currentQuestion = Math.min(
          Math.max(draft.currentQuestion, 0),
          Math.max(questionCount - 1, 0),
        );

        if (isCompleted) draft.pendingAnswers = {};
        draft.answers = answers;
        draft.currentQuestion = currentQuestion;
        persistDraft(draft);

        if (cancelled) return;
        const question = payload.attempt.questions;
       
        dispatch({
          type: "RESTORE_QUIZ",
          payload: {
            answers,
            currentQuestion,
            question,
            isCompleted,
            timeLeft: payload.remainingTime,
            result: payload.result || {},
          },
        });
        setIsReady(true);

        if (!isCompleted) {
          for (const [questionId, item] of Object.entries(
            draft.pendingAnswers,
          )) {
            saveAnswer(questionId, item.answers);
          }
        }
      } catch (error) {
        errorAlert(error)
        
        if (cancelled || !draftRef.current) return;
        const draft = draftRef.current;
        const questionCount =
          quizAttempt?.questions?.length ?? state.questions.length;

        const currentQuestion = Math.min(
          Math.max(draft.currentQuestion, 0),
          Math.max(questionCount - 1, 0),
        );

        dispatch({
          type: "RESTORE_QUIZ",
          payload: {
            answers: draft.answers,
            currentQuestion,
            isCompleted: false,

          },
        });
        setIsReady(true);
        setSaveError(`Working from the local recovery copy: ${error.message}`);
        for (const [questionId, item] of Object.entries(draft.pendingAnswers)) {
          saveAnswer(questionId, item.answers);
        }
      }
    }

    restoreAttempt();

    // Reattempt locally pending saves when the browser reconnects.
    function syncPendingAnswers() {
      if (!draftRef.current) return;
      for (const [questionId, item] of Object.entries(
        draftRef.current.pendingAnswers,
      )) {
        saveAnswer(questionId, item.answers);
      }
    }
    window.addEventListener("online", syncPendingAnswers);
    return () => {
      cancelled = true;
      window.removeEventListener("online", syncPendingAnswers);
    };
  }, []);

  // Handles single-choice and multiple-choice answer selection.
  function selectedAnswer(option) {
  
    if (!isReady || isSubmitting) return;
    if (currentQuestion.type === "single") {
      const answers = [option];
      dispatch({
        type: "SELECT_SINGLE",
        payload: {
          questionId: currentQuestion.questionID,
          userAnswer: answers,
          answerLimit: currentQuestion.answerLimit,
        },
      });
      saveAnswer(currentQuestion.questionID, answers);
      return;
    }

    if (currentQuestion.type === "multiple") {
      const currentAnswers =
        draftRef.current.answers[currentQuestion.questionID] || [];

      const answers = currentAnswers.includes(option)
        ? currentAnswers.filter((answer) => answer !== option)
        : currentAnswers.length < currentQuestion.answerLimit
          ? [...currentAnswers, option]
          : null;

      if (answers === null) return;

      dispatch({
        type: "MULTI_SELECT",
        payload: {
          questionId: currentQuestion.questionID,
          userAnswer: option,
          answerLimit: currentQuestion.answerLimit,
        },
      });
        setTimeout(() => {
          saveAnswer(currentQuestion.questionID, answers);
        }, 200);
    }
  }

  // Moves to the previous question and persists the new position.
  function previousQuestion() {
    if (!isReady || state.currentQuestion === 0) return;
    draftRef.current.currentQuestion = state.currentQuestion - 1;
    persistDraft(draftRef.current);
    dispatch({
      type: "PREVIOUS_QUESTION",
    });
  }

  // Moves to the next question and persists the new position.
  function nextQuestion() {
    if (!isReady || isLastQuestion) return;
    draftRef.current.currentQuestion = state.currentQuestion + 1;
    persistDraft(draftRef.current);
    dispatch({
      type: "NEXT_QUESTION",
    });
  }

  // Saves all pending answers, submits the attempt, and completes the quiz.
  async function handleSubmit() {
    if (!isReady || !isLastQuestion || isSubmitting) return;

    setIsSubmitting(true);
    setSaveError("");
    try {
      await Promise.allSettled([...pendingSaves.current]);

      const unsavedAnswers = Object.entries(draftRef.current.pendingAnswers);
      if (unsavedAnswers.length > 0) {
        const retryRequests = unsavedAnswers.map(([questionId, item]) =>
          saveAnswer(questionId, item.answers),
        );
        await Promise.allSettled(retryRequests);
      }

      if (Object.keys(draftRef.current.pendingAnswers).length > 0) {
        throw new Error(
          "Some answers could not be saved. Please try submitting again.",
        );
      }

      const response = await fetch_records(
        `${ATTEMPT_URL}/${encodeURIComponent(attemptIdRef.current)}/submit`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      );

      if (!response.ok) {
        throw new Error(`Quiz submission failed (${response.status}).`);
      }

      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
        localStorage.removeItem(ATTEMPT_STORAGE_KEY);
      } catch (error) {
        setSaveError(
          `Quiz submitted, but local recovery data could not be cleared: ${error.message}`,
        );
      }
      const responseData = await response.json();
      const payload = {
        answers: {},
        question: [],
        Result: responseData.result || {},
        currentQuestion: 0,
        isCompleted: true,
        timeLeft: 0,
      };
      console.log("Quiz submitted successfully:",   responseData);
      dispatch({
        type: "COMPLETED",
        payload: payload,
      });
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Page layout and rendered quiz UI.
  return (
    <>
      <div className="bg-slate-50 text-slate-800">
        {/* Top application header. */}
        <Header />

        <div className="flex min-h-[calc(100vh-72px)]">
          {/* Left navigation and the quiz content area. */}
          <SiderBar />
          {(state?.questions?.length > 0 || (isReady && state.isCompleted)) && (
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                {state.isCompleted ? (
                  // Completion view shown after successful submission.
                  <Result state={state} />
                ) : (
                  // Active quiz card.
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-9">
                    {/* Quiz category and title. */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
                        JavaScript Basics
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                      JavaScript Fundamentals Quiz
                    </h2>

                    <p className="text-slate-500 mb-7">
                      Test your knowledge of JavaScript with these multiple
                      choice questions.
                    </p>

                    {/* Progress indicator and attempt restoration status. */}
                    <ProgressBar
                      currentQuestion={state.currentQuestion + 1}
                      question={state.questions.length}
                    />

                    {!isReady && (
                      <p className="mb-4 text-sm text-slate-500" role="status">
                        Restoring your quiz attempt...
                      </p>
                    )}

                    {/* Current question text. */}
                    <h3 className="text-xl sm:text-2xl font-bold leading-relaxed text-slate-900 mb-6">
                      {currentQuestion.question}
                    </h3>

                    {/* Answer choices; selected options receive a distinct style. */}
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => {
                        const answerSelected =
                          state.answers[currentQuestion.questionID] || [];
                     

                        const isSelected = answerSelected.includes(option);
               
                        const className = isSelected
                          ? "w-full flex items-center gap-4 p-4 border-2 border-emerald-500 bg-emerald-50 rounded-xl text-left transition"
                          : "w-full flex items-center gap-4 p-4 border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 rounded-xl text-left transition";

                        const spans = isSelected
                          ? "w-10 h-10 shrink-0 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold"
                          : "w-10 h-10 shrink-0 rounded-full bg-slate-200 flex items-center justify-center font-bold";

                        return (
                          <button
                            key={index}
                            className={className}
                            disabled={!isReady || isSubmitting}
                            onClick={() => {
                              selectedAnswer(option);
                            }}
                          >
                            <span className={spans}>
                              {String.fromCharCode(65 + index)}
                            </span>
                            <span className="font-mono text-sm sm:text-base">
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Save progress and error feedback. */}
                    {pendingSaveCount > 0 && (
                      <p className="mt-4 text-sm text-slate-500" role="status">
                        Saving answers...
                      </p>
                    )}
                    {saveError && (
                      <p className="mt-4 text-sm text-red-600" role="alert">
                        {saveError}
                      </p>
                    )}

                    {/* Previous/next navigation or final submission button. */}
                    <div className="flex justify-between items-center mt-8 gap-4">
                      <button
                        onClick={previousQuestion}
                        disabled={
                          !isReady ||
                          state.currentQuestion === 0 ||
                          isSubmitting
                        }
                        className="flex items-center gap-2 px-4 sm:px-6 py-3 border-2 border-indigo-500 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5 8.25 12l7.5-7.5"
                          />
                        </svg>

                        <span className="hidden sm:block">Previous</span>
                      </button>

                      {isLastQuestion ? (
                        <button
                          onClick={handleSubmit}
                          disabled={!isReady || isSubmitting}
                          className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                          <span>
                            {isSubmitting ? "Submitting..." : "Submit"}
                          </span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m8.25 4.5 7.5 7.5-7.5 7.5"
                            />
                          </svg>
                        </button>
                      ) : (
                        <button
                          onClick={nextQuestion}
                          disabled={!isReady || isSubmitting}
                          className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                          <span>Next</span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m8.25 4.5 7.5 7.5-7.5 7.5"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </main>
          )}

        </div>
      </div>
    </>
  );
}

export default StartQuiz;
