import { useRef, useState } from "react";

import SiderBar from "../Aside";

import Header from "../conf/Header";

function QuizForm() {
  const [correct, setCorrect] = useState([]);
  const [Mchoice, setMchoice] = useState("");
  const [answerLimit, setAnswerLimit] = useState("1");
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

    {
      id: 5,

      text: "",
    },
  ]);
  const checkboxes = useRef(null);
  const choices = useRef(null);

  const [formData, setFormData] = useState({
    quizId: "",
    question: "",
    questionType: "none",
    answerLimit: "1",
  });

  function handleAddCorrect(e, value) {
    // Empty options cannot be selected as correct answers.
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
    const maxLimit = Number.parseInt(answerLimit, 10);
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

  function showCorrect() {
    console.log(correct);
  }

  function Choices() {
    const limit = 1;

    if (!choices.current || choices.current.value === "none") {
      if (correct.length > 0) {
        const nn = correct.slice(limit);
        setCorrect(correct.slice(0, limit));
        handlecheckboxChange(nn);
      }
      setMchoice("");
      setAnswerLimit("1");

      return;
    }

    setMchoice(choices.current.value);
    setAnswerLimit("1");
  }

  function handeleLimit(event) {
    const nextLimit = Number.parseInt(event.target.value, 10);
    const removedAnswers = correct.slice(nextLimit);
    console.log(nextLimit);

    setAnswerLimit(event.target.value);
    setCorrect(correct.slice(0, nextLimit));

    // Uncheck only answers that exceed the new limit.
    document
      .querySelectorAll("input[type='checkbox'].checkbox")
      .forEach((checkbox) => {
        if (removedAnswers.includes(checkbox.value)) {
          checkbox.checked = false;
        }
      });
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
                  <form className="p-2">
                    <div className="flex flex-col mb-2">
                      <label htmlFor="">Select Quiz</label>

                      <select
                        name=""
                        id=""
                        onChange={showCorrect}
                        className="w-full border-2 border-gray-400 p-2 rounded-xl"
                      >
                        <option value="">Select Quiz</option>

                        <option value="">Biology</option>

                        <option value="">Chemistry </option>

                        <option value="">Maths</option>
                      </select>
                    </div>

                    <div className="flex flex-col mb-2 ">
                      <label htmlFor="">Enter Question</label>

                      <textarea
                        name=""
                        placeholder="Enter your Question"
                        id=""
                        className="w-full border-2 border-gray-400 p-2 rounded-xl"
                      ></textarea>
                    </div>

                    <div className="flex w-full  flex-wrap">
                      <div className="flex flex-col  w-full  md:w-1/2 pr-2">
                        <label htmlFor="">Question Type</label>

                        <select
                          name=""
                          onChange={Choices}
                          id=""
                          ref={choices}
                          className="w-full border-2 border-gray-400 p-2 rounded-xl"
                        >
                          <option value="none">Select Choice</option>

                          <option value="Single">Single Choice</option>

                          <option value="Multiple">Multiple Choice</option>
                        </select>
                      </div>

                      <div className="flex flex-col  w-full md:w-1/2">
                        <label htmlFor="">Answer Limit</label>

                        {Mchoice === "" ? (
                          <select
                            name=""
                            id=""
                            disabled
                            className="w-full border-2 border-gray-400 p-2 rounded-xl"
                          >
                            <option value="1">Select Limit</option>
                          </select>
                        ) : Mchoice === "Single" ? (
                          <select
                            name=""
                            id=""
                            value={answerLimit}
                            onChange={handeleLimit}
                            className="w-full border-2 border-gray-400 p-2 rounded-xl"
                          >
                            <option value="1">1</option>
                          </select>
                        ) : (
                          <select
                            name=""
                            id=""
                            value={answerLimit}
                            className="w-full border-2 border-gray-400 p-2 rounded-xl"
                            onChange={handeleLimit}
                          >
                            <option value="1">1</option>

                            <option value="2">2</option>

                            <option value="3">3</option>

                            <option value="4">4</option>
                          </select>
                        )}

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
                              ref={checkboxes}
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
                      <button className="bg-gray-300 px-2 py-1.5 rounded-xl">
                        Reset
                      </button>

                      <button className="bg-indigo-500 px-2 py-1.5 rounded-xl text-white">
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
                        What is the capital of Nigeria?{" "}
                        <span className="text-red-500 font-bold text-sm">
                          *
                        </span>
                      </h3>
                    </div>
                    <div className="options flex flex-col gap-2 px-4">
                      {qoption
                        .slice(0, answerLimit === "4" ? 5 : 4)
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
                            {Mchoice === "" ? "None" : Mchoice}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-gray-500 text-sm">
                              Answer Limit:{" "}
                            </p>
                            <span className="text-indigo-900 font-semibold">
                              {Mchoice === "" ? "0" : answerLimit}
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
