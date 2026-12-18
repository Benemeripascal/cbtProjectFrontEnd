
import { useState } from "react";
import SiderBar from "../Aside";
import Header from "../conf/Header";
import {
  successToast,
  warningToast,
} from "../AlertComponent/Toast";
import TimeFormat from "../utlility/TImerFormatter";
import { fetch_records } from "../../api/FetchApi";
import { Auth_login } from "../../Context/LoginContent";

const initialFormData = {
  title: "",
  code: "",
  description: "",
  category: "",
  duration: "30",
  totalQuestions: "1",
  isPublished: false,
};

function Mainform() {
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const authenticate = Auth_login();

  // Handle input changes
  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "code"
            ? value.toUpperCase()
            : value,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  // Validate form
  function validateForm() {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = "Title is required";
    }

    if (!formData.code.trim()) {
      errors.code = "Quiz code is required";
    }

    if (!formData.description.trim()) {
      errors.description = "Description is required";
    }

    if (!formData.category.trim()) {
      errors.category = "Category is required";
    }

    if (
      !Number.isInteger(Number(formData.duration)) ||
      Number(formData.duration) < 1
    ) {
      errors.duration = "Duration must be at least 1 minute";
    }

    if (
      !Number.isInteger(Number(formData.totalQuestions)) ||
      Number(formData.totalQuestions) < 1
    ) {
      errors.totalQuestions = "Enter at least 1 question";
    }

    setError(errors);

    return Object.keys(errors).length === 0;
  }

  // Submit form
  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    if (!validateForm()) {
      warningToast("Please check your inputs");
      return;
    }

    setIsSubmitting(true);

    try {
      const quizData = {
        ...formData,
        title: formData.title.trim(),
        code: formData.code.trim().toUpperCase(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        duration: Number(formData.duration),
        totalQuestions: Number(formData.totalQuestions),
        isPublished: formData.isPublished,
      };

      const response = await fetch_records(
        "/api/createQuiz",
        {
          method: "POST",
          body: JSON.stringify(quizData),
        },
        authenticate.dispatch,
        authenticate.state.accessToken
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to create quiz. Please try again."
        );
      }

      if (!result.sent) {
        throw new Error(result.message || "Quiz creation failed");
      }

      successToast("Quiz created successfully");

      setFormData(initialFormData);
      setError({});
    } catch (err) {
      warningToast(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // Reset form
  function handleReset() {
    setFormData(initialFormData);
    setError({});
  }

  return (
    <div className="bg-slate-50 text-slate-800">
      <Header />

      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-9">

              <div className="mb-3">
                <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
                  Create a new quiz
                </span>
              </div>

              <p className="mb-7 text-slate-500">
                Add a new quiz by completing the form below.
              </p>

              <form
                className="p-2"
                onSubmit={handleSubmit}
                onReset={handleReset}
              >
                <fieldset disabled={isSubmitting}>

                  {/* Quiz Title */}
                  <div className="mb-4 flex flex-col">
                    <label htmlFor="title" className="mb-1 font-medium">
                      Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      id="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter quiz title"
                      required
                      maxLength={150}
                      aria-invalid={!!error.title}
                      className="w-full rounded-xl border-2 border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
                    />

                    {error.title && (
                      <p className="mt-1 text-sm text-red-500">
                        {error.title}
                      </p>
                    )}
                  </div>

                  {/* Quiz Code */}
                  <div className="mb-4 flex flex-col">
                    <label htmlFor="code" className="mb-1 font-medium">
                      Quiz Code
                    </label>

                    <input
                      type="text"
                      name="code"
                      id="code"
                      value={formData.code}
                      onChange={handleChange}
                      placeholder="Enter quiz code"
                      required
                      maxLength={30}
                      aria-invalid={!!error.code}
                      className="w-full rounded-xl border-2 border-gray-300 px-3 py-2 uppercase outline-none focus:border-indigo-500"
                    />

                    {error.code && (
                      <p className="mt-1 text-sm text-red-500">
                        {error.code}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div className="mb-4 flex flex-col">
                    <label
                      htmlFor="description"
                      className="mb-1 font-medium"
                    >
                      Description
                    </label>

                    <textarea
                      name="description"
                      id="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Enter quiz description"
                      required
                      rows={4}
                      maxLength={2000}
                      aria-invalid={!!error.description}
                      className="w-full rounded-xl border-2 border-gray-300 p-3 outline-none focus:border-indigo-500"
                    />

                    {error.description && (
                      <p className="mt-1 text-sm text-red-500">
                        {error.description}
                      </p>
                    )}
                  </div>

                  {/* Category and Duration */}
                  <div className="flex w-full flex-wrap gap-y-4">

                    <div className="flex w-full flex-col md:w-1/2 md:pr-2">
                      <label
                        htmlFor="category"
                        className="mb-1 font-medium"
                      >
                        Category
                      </label>

                      <input
                        type="text"
                        name="category"
                        id="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Biology"
                        required
                        maxLength={100}
                        aria-invalid={!!error.category}
                        className="w-full rounded-xl border-2 border-gray-300 p-2 outline-none focus:border-indigo-500"
                      />

                      {error.category && (
                        <p className="mt-1 text-sm text-red-500">
                          {error.category}
                        </p>
                      )}
                    </div>

                    <div className="flex w-full flex-col md:w-1/2">
                      <label
                        htmlFor="duration"
                        className="mb-1 font-medium"
                      >
                        Duration ({TimeFormat(formData.duration)})
                      </label>

                      <input
                        type="number"
                        name="duration"
                        id="duration"
                        min="1"
                        step="1"
                        value={formData.duration}
                        onChange={handleChange}
                        required
                        aria-invalid={!!error.duration}
                        className="w-full rounded-xl border-2 border-gray-300 p-2 outline-none focus:border-indigo-500"
                      />

                      {error.duration && (
                        <p className="mt-1 text-sm text-red-500">
                          {error.duration}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Total Questions */}
                  <div className="mt-4 flex flex-col">
                    <label
                      htmlFor="totalQuestions"
                      className="mb-1 font-medium"
                    >
                      Total Questions
                    </label>

                    <input
                      type="number"
                      name="totalQuestions"
                      id="totalQuestions"
                      min="1"
                      step="1"
                      value={formData.totalQuestions}
                      onChange={handleChange}
                      required
                      aria-invalid={!!error.totalQuestions}
                      className="w-full rounded-xl border-2 border-gray-300 p-2 outline-none focus:border-indigo-500"
                    />

                    {error.totalQuestions && (
                      <p className="mt-1 text-sm text-red-500">
                        {error.totalQuestions}
                      </p>
                    )}
                  </div>

                  {/* Publish Quiz */}
                  <div className="mt-5 flex items-center gap-4">
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        role="switch"
                        name="isPublished"
                        checked={formData.isPublished}
                        onChange={handleChange}
                      />

                      <span className="slider"></span>
                    </label>

                    <div>
                      <h3 className="font-medium">Publish Quiz</h3>
                      <p className="text-sm text-gray-500">
                        Make this quiz available to users.
                      </p>
                    </div>
                  </div>

                </fieldset>

                {/* Form Buttons */}
                <div className="mt-6 flex justify-end gap-3">

                  <button
                    type="reset"
                    disabled={isSubmitting}
                    className="rounded-xl bg-gray-200 px-4 py-2 text-gray-700 transition hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Reset
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-xl bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Creating..." : "Save Quiz"}
                  </button>

                </div>
              </form>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Mainform;

