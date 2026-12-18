import { useEffect } from "react";
import SiderBar from "./Aside";
import ProgressBar from "./ProgressBar";
import { ContextProvider } from "../Context/ContextApi";

import Result from "./Result";
import Header from "./conf/Header";

function StartQuiz() {
  const { state, dispatch } = ContextProvider();
  const currentQuestion = state.questions[state.currentQuestion];
  const isLastQuestion = state.currentQuestion === state.questions.length - 1;

  // function to handle the navbar
  useEffect(() => {
    if (!state.isActive) {
      dispatch({
        type: "START_QUIZ",
      });
    }
  }, []);

  function selectedAnswer(option) {
    console.log(state);
    if (currentQuestion.type === "single") {
      return dispatch({
        type: "SELECT_SINGLE",
        payload: {
          questionId: currentQuestion.id,
          userAnswer: [option],
          answerLimit: currentQuestion.correctAnswers.length,
        },
      });
    }

    if (currentQuestion.type === "multiple") {
      return dispatch({
        type: "MULTI_SELECT",
        payload: {
          questionId: currentQuestion.id,
          userAnswer: option,
          answerLimit: currentQuestion.correctAnswers.length,
        },
      });
    }
  }

  function previousQuestion() {
    if (state.currentQuestion === 0) return;
    dispatch({
      type: "PREVIOUS_QUESTION",
    });
  }

  function nextQuestion() {
    if (isLastQuestion) return;
    dispatch({
      type: "NEXT_QUESTION",
    });
  }

  function handleSubmit() {
    if (isLastQuestion) {
      dispatch({
        type: "COMPLETED",
      });
    }
  }

  return (
    <>
      <div className="bg-slate-50 text-slate-800">
        <Header />

        <div className="flex min-h-[calc(100vh-72px)]">
          <SiderBar />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {state.isCompleted ? (
                <Result state={state} />
              ) : (
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-9">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
                      JavaScript Basics
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                    JavaScript Fundamentals Quiz
                  </h2>

                  <p className="text-slate-500 mb-7">
                    Test your knowledge of JavaScript with these multiple choice
                    questions.
                  </p>

                  <ProgressBar
                    currentQuestion={state.currentQuestion + 1}
                    question={state.questions.length}
                  />

                  <h3 className="text-xl sm:text-2xl font-bold leading-relaxed text-slate-900 mb-6">
                    {currentQuestion.question}
                  </h3>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => {
                      const answerSelected =
                        state.answers[currentQuestion.id] || [];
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

                  <div className="flex justify-between items-center mt-8 gap-4">
                    <button
                      onClick={previousQuestion}
                      disabled={state.currentQuestion === 0}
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
                        className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                      >
                        <span>Submit</span>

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
        </div>
      </div>
    </>
  );
}

export default StartQuiz;
