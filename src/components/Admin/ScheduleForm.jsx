// import React from 'react'

// function ScheduleForm() {
//   return (
//     <div>
//       <h4>Home</h4>
//     </div>
//   )
// }

// export default ScheduleForm
import { useState } from "react";
import SiderBar from "../Aside";
import { errorToast, successToast, warningToast } from "../AlertComponent/Toast";
import Header from "../conf/Header";

const initialFormData = {
  title: "",
  subject: "",
  instructions: "",
  startDate: "",
  endDate: "",
  status: "draft",
};

const statuses = ["draft", "scheduled", "active", "completed"];

function ScheduleForm({ subjects = [], onSubmit }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  console.log(errors);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  }

  function validateForm() {
    const nextErrors = {};
    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);

    if (!formData.title.trim()) {
      nextErrors.title = "Title is required.";
    }

    if (!/^[\da-f]{24}$/i.test(formData.subject.trim())) {
      nextErrors.subject = "Enter a valid 24-character Subject ID.";
    }

    if (!formData.instructions.trim()) {
      nextErrors.instructions = "Instructions are required.";
    }

    if (!formData.startDate || Number.isNaN(startDate.getTime())) {
      nextErrors.startDate = "Enter a valid start date and time.";
    }

    if (!formData.endDate || Number.isNaN(endDate.getTime())) {
      nextErrors.endDate = "Enter a valid end date and time.";
    } else if (!Number.isNaN(startDate.getTime()) && endDate <= startDate) {
      nextErrors.endDate = "End date must be after the start date.";
    }

    if (!statuses.includes(formData.status)) {
      nextErrors.status = "Select a valid exam status.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      warningToast("Check the exam details and try again.");
      return;
    }

    const examData = {
      title: formData.title.trim(),
      subject: formData.subject.trim(),
      instructions: formData.instructions.trim(),
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
      status: formData.status,
    };

    try {
      if (onSubmit) {
        await onSubmit(examData);
      } else {
        console.log("Exam details are ready to submit", examData);
      }
      successToast("Exam details are ready to submit");
    } catch (error) {
      console.error("Unable to submit exam details", error);
      errorToast("Unable to save the exam. Please try again.");
    }
  }

  function handleReset() {
    setFormData(initialFormData);
    setErrors({});
  }

  const inputClassName =
    "w-full rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-4xl">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-9">
              <div className="mb-3">
                <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
                  Exam schedule
                </span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Schedule an exam
              </h1>
              <p className="mb-7 mt-1 text-slate-500">
                Enter the exam details, subject, and availability window.
              </p>

              <form
                className="space-y-4"
                onSubmit={handleSubmit}
                onReset={handleReset}
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="title" className="font-medium">
                    Exam title
                  </label>
                  <input
                    className={inputClassName}
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    aria-describedby={errors.title ? "title-error" : undefined}
                  />
                  {errors.title && (
                    <p className="text-sm text-red-600" id="title-error">
                      {errors.title}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="font-medium">
                    Subject
                  </label>
                  {subjects.length > 0 ? (
                    <select
                      className={inputClassName}
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                    >
                      <option value="">Select a subject</option>
                      {subjects.map((subject) => (
                        <option key={subject._id} value={subject._id}>
                          {subject.name || subject.title || subject._id}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <>
                      <input
                        className={inputClassName}
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter the Subject ObjectId"
                        required
                        aria-describedby={
                          errors.subject ? "subject-error" : undefined
                        }
                      />
                      <p className="text-sm text-slate-500">
                        Use the subject’s 24-character MongoDB ObjectId.
                      </p>
                    </>
                  )}
                  {errors.subject && (
                    <p className="text-sm text-red-600" id="subject-error">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="instructions" className="font-medium">
                    Instructions
                  </label>
                  <textarea
                    className={inputClassName}
                    id="instructions"
                    name="instructions"
                    rows="5"
                    value={formData.instructions}
                    onChange={handleChange}
                    required
                    aria-describedby={
                      errors.instructions ? "instructions-error" : undefined
                    }
                  />
                  {errors.instructions && (
                    <p className="text-sm text-red-600" id="instructions-error">
                      {errors.instructions}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="startDate" className="font-medium">
                      Start date and time
                    </label>
                    <input
                      className={inputClassName}
                      id="startDate"
                      name="startDate"
                      type="datetime-local"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                      aria-describedby={
                        errors.startDate ? "startDate-error" : undefined
                      }
                    />
                    {errors.startDate && (
                      <p className="text-sm text-red-600" id="startDate-error">
                        {errors.startDate}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="endDate" className="font-medium">
                      End date and time
                    </label>
                    <input
                      className={inputClassName}
                      id="endDate"
                      name="endDate"
                      type="datetime-local"
                      value={formData.endDate}
                      onChange={handleChange}
                      required
                      aria-describedby={
                        errors.endDate ? "endDate-error" : undefined
                      }
                    />
                    {errors.endDate && (
                      <p className="text-sm text-red-600" id="endDate-error">
                        {errors.endDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="status" className="font-medium">
                    Status
                  </label>
                  <select
                    className={inputClassName}
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="reset"
                    className="rounded-xl bg-gray-200 px-4 py-2 font-medium text-slate-700 hover:bg-gray-300"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                  >
                    Save exam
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

export default ScheduleForm;