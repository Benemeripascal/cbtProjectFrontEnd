import { useRef, useState, useEffect } from "react";

import SiderBar from "../Aside";

import Header from "../conf/Header";
import { errorToast, warningToast } from "../AlertComponent/Toast";
import { validateQuizForm } from "./Validations";
import { fetch_records } from "../../api/FetchApi";
import { Auth_login } from "../../Context/LoginContent";



function QuizForm() {
  const [correct, setCorrect] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
const authenticate = Auth_login();
  const [qoption, setqoption] = useState([
    {
      id: 1,
      text: "",
    },
    {
      id: 2,
      text: "",
    },
    {
      id: 3,
      text: "",
    },
    {
      id: 4,
      text: "",
    },
  ]);

  const [formData, setFormData] = useState({
    quizId: "none",
    question: "",
    questionType: "Single",
    answerLimit: "1",
  });

  function handleAddCorrect(e, value) {
    if (value.trim() === "") {
      e.target.checked = false;
      return;
    }

    // Unchecking an option removes its value from the correct-answer list.
    if (!e.target.checked) {
      setCorrect((prev) => prev.filter((answer) => answer !== value));
      return;
    }

    // Reject duplicate values and selections beyond the configured limit.
    const maxLimit = Number.parseInt(formData.answerLimit, 10);
    if (correct.includes(value) || correct.length >= maxLimit) {
      e.target.checked = false;
      return;
    }

    // Add the selected value only if it is not already in the list.
    setCorrect((prev) => (prev.includes(value) ? prev : [...prev, value]));
  }

  function handlecheckboxChange(content) {
    document
      .querySelectorAll("input[type='checkbox'].checkbox")
      .forEach((checkbox) => {
        if (content.includes(checkbox.value)) {
          checkbox.checked = false;
        }
      });
  }

  function handleChange(event) {
    const type = event.target.value;
    setFormData((prev) => ({
      ...prev,
      quizId: type,
    }));
  }
  // function to handle question entry
  function handleQuestion(event) {
    const type = event.target.value;
    setFormData((prev) => ({
      ...prev,
      question: type,
    }));
  }

  function Choices(event) {
    const type = event.target.value;
    const nextLimit = "1";

    setFormData((prev) => ({
      ...prev,
      questionType: type,
      answerLimit: nextLimit,
    }));

    if (type === "none" || type === "Single") {
      const removedAnswers = [
        ...correct.slice(1),
        ...qoption
          .slice(4)
          .map((option) => option.text)
          .filter(Boolean),
      ];

      setqoption((prev) => prev.slice(0, 4));
      setCorrect((prev) =>
        prev.slice(0, 1).filter((answer) => !removedAnswers.includes(answer)),
      );
      handlecheckboxChange(removedAnswers);
    }
  }

  function handeleLimit(event) {
    const nextLimit = Number.parseInt(event.target.value, 10);
    const fifthOption = qoption[4];

    const removedAnswers = [
      ...correct.slice(nextLimit),
      ...(nextLimit < 4 && fifthOption?.text ? [fifthOption.text] : []),
    ];

    setFormData((prev) => ({
      ...prev,
      answerLimit: event.target.value,
    }));

    setqoption((prev) =>
      nextLimit === 4
        ? prev.length < 5
          ? [...prev, { id: 5, text: "" }]
          : prev
        : prev.slice(0, 4),
    );
    setCorrect((prev) =>
      prev
        .slice(0, nextLimit)
        .filter((answer) => !removedAnswers.includes(answer)),
    );

    handlecheckboxChange(removedAnswers);
  }

  function handleOptionChange(id, event) {
    const value = event.target.value;
    const oldOption = qoption.find((option) => option.id === id);
    const mainCheckbox = event.target.previousElementSibling;

    // If the edited option was marked correct, remove its old text.
    if (oldOption && correct.includes(oldOption.text)) {
      setCorrect((prev) => prev.filter((answer) => answer !== oldOption.text));
      mainCheckbox.checked = false;
    }
    setqoption((prev) =>
      prev.map((option) =>
        option.id === id ? { ...option, text: value } : option,
      ),
    );
  }

  // function to handle the submit button
  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateQuizForm(formData, qoption, correct);
    if (validationError) {
      warningToast(validationError);
      return;
    }

    const questionData = {
      ...formData,
      answerLimit: Number(formData.answerLimit),
      correctAnswers: correct,
      options: qoption.filter((option) => option.text.trim() !== ""),
    };
  }

  // fetching Subjects for the questions
  useEffect(() => {
    setIsSubmitting(true);
    const controller = new AbortController();
    const fetch_Subjects = async () => {
      
      try {
        const response = await fetch_records(
          "/api/getMock",
          {
            method: "GET",
            signal: controller.signal,
          },
          authenticate.dispatch,
          authenticate.state.accessToken,
        );

        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.message || "Unable to get Subjects");
        }

        if (!result.sent) {
          throw new Error(result.message || "Failed to get Subjects");
        }
        console.log(result);
      } catch (error) {
        console.log(error.message || "something went wrong");
      } finally {
        setIsSubmitting(false);
      }
    };
    fetch_Subjects();
    return () => {
      controller.abort();
    };
  }, []);
  return (
    <>
      <div className="bg-slate-50 text-slate-800">
        <Header />

        <div className="flex min-h-[calc(100vh-72px)]">
          <SiderBar />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-9 ">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
                    Add Quiz
                  </span>
                </div>

                <p className="text-slate-500 mb-7">
                  Creat a question for the selected quiz
                </p>

                <div className="grid xl:grid-cols-2 items-start gap-3">
                  <form className="p-2" onSubmit={handleSubmit}>
                    <div className="flex flex-col mb-2">
                      <label htmlFor="">Select Quiz</label>

                      <select
                        name="quizId"
                        id=""
                        value={formData.quizId}
                        onChange={handleChange}
                        className="w-full border-2 border-gray-400 p-2 rounded-xl"
                      >
                        <option value="none">Select Quiz</option>

                        <option value="Biology">Biology</option>

                        <option value="Chemistry">Chemistry </option>

                        <option value="Maths">Maths</option>
                      </select>
                    </div>

                    <div className="flex flex-col mb-2 ">
                      <label htmlFor="">Enter Question</label>

                      <textarea
                        name="question"
                        onChange={handleQuestion}
                        value={formData.question}
                        placeholder="Enter your Question"
                        id=""
                        className="w-full border-2 border-gray-400 p-2 rounded-xl"
                      ></textarea>
                    </div>

                    <div className="flex w-full  flex-wrap">
                      <div className="flex flex-col  w-full  md:w-1/2 pr-2">
                        <label htmlFor="">Question Type</label>

                        <select
                          name="questionType"
                          onChange={Choices}
                          id=""
                          value={formData.questionType}
                          className="w-full border-2 border-gray-400 p-2 rounded-xl"
                        >
                          {/* <option value="none">Select Choice</option> */}

                          <option value="Single">Single Choice</option>

                          <option value="Multiple">Multiple Choice</option>
                        </select>
                      </div>

                      <div className="flex flex-col  w-full md:w-1/2">
                        <label htmlFor="">Answer Limit</label>
                        <select
                          name="answerLimit"
                          value={formData.answerLimit}
                          onChange={handeleLimit}
                          disabled={formData.questionType === "none"}
                          className="w-full border-2 border-gray-400 p-2 rounded-xl"
                        >
                          <option value="1">1</option>
                          {formData.questionType === "Multiple" && (
                            <>
                              <option value="2">2</option>
                              <option value="3">3</option>
                              <option value="4">4</option>
                            </>
                          )}
                        </select>

                        <p className="text-gray-400 text-sm">
                          How many options can user select
                        </p>
                      </div>
                    </div>

                    <div className="options">
                      <h3 className="mb-4">
                        Options{" "}
                        <span className="text-red-500 font-bold text-sm"></span>
                      </h3>

                      {qoption.map((e, index) => {
                        return (
                          <div
                            className="flex items-center gap-2.5  mb-2"
                            key={index}
                          >
                            <input
                              type="checkbox"
                              className="checkbox"
                              value={e.text}
                              onChange={(d) => handleAddCorrect(d, e.text)}
                            />

                            <input
                              type="text"
                              id="optionRef"
                              className="w-full py-2 px-2 rounded-xl border-2 border-gray-400"
                              placeholder={`Option ${String.fromCharCode(65 + index)}`}
                              value={e.text}
                              onChange={(opt) => handleOptionChange(e.id, opt)}
                            />
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between mt-5">
                      <button
                        type="button"
                        className="bg-gray-300 px-2 py-1.5 rounded-xl"
                      >
                        Reset
                      </button>

                      <button
                        type="submit"
                        className="bg-indigo-500 px-2 py-1.5 rounded-xl text-white"
                      >
                        Save Question
                      </button>
                    </div>
                  </form>

                  <div className=" bg-indigo-50  rounded-xl border-2 border-indigo-100">
                    <div className="w-full flex items-center gap-2 border-b-2 p-4 border-indigo-100">
                      <i
                        className="fa fa-eye text-xl text-indigo-950"
                        aria-hidden="true"
                      ></i>
                      <h4 className="text-xl font-bold text-indigo-950">
                        Preview
                      </h4>
                    </div>
                    <div className="question flex items-center gap-2 px-4 py-3">
                      <h1>1</h1>
                      <h3 className="p-2">
                        {formData.question || "Your question will appear here"}
                        <span className="text-red-500 font-bold text-sm">
                          *
                        </span>
                      </h3>
                    </div>
                    <div className="options flex flex-col gap-2 px-4">
                      {qoption
                        .slice(0, formData.answerLimit === "4" ? 5 : 4)
                        .map((option, index) => (
                          <div
                            className="flex items-center gap-2"
                            key={option.id}
                          >
                            <input type="checkbox" />
                            <p>
                              {String.fromCharCode(65 + index)}.{" "}
                              {option.text ||
                                `Option ${String.fromCharCode(65 + index)}`}
                            </p>
                          </div>
                        ))}
                    </div>
                    <div className=" px-4 py-3 border-t-2 border-indigo-100 mt-2.5">
                      <div className="flex items-center gap-2 mb-2 text-xl">
                        <i
                          className="fa fa-cog text-indigo-900"
                          aria-hidden="true"
                        ></i>
                        <h2 className="font-semibold">Settings</h2>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <p className="text-gray-500 text-sm">
                            Question Type:{" "}
                          </p>
                          <span className="text-indigo-900 font-semibold">
                            {formData.questionType === "none"
                              ? "None"
                              : formData.questionType}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-gray-500 text-sm">
                              Answer Limit:{" "}
                            </p>
                            <span className="text-indigo-900 font-semibold">
                              {formData.questionType === "none"
                                ? "0"
                                : formData.answerLimit}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-gray-500 text-sm">
                            Correct Answer:{" "}
                          </p>
                          <span className="text-indigo-900 font-semibold">
                            {correct.length === 0 ? "None" : correct.join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default QuizForm;
