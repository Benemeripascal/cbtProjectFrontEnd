import { Link } from "react-router-dom";
import { ContextProvider } from "../../../Context/ContextApi";
import SiderBar from "../../Aside";
import Header from "../../conf/Header";

function DashBoard() {
  const { state } = ContextProvider();
  const questionCount = state.questions.length;
  const answeredCount = Object.values(state.answers).filter(
    (answer) => answer.length > 0,
  ).length;
  const scorePercentage = state.isCompleted
    ? Math.round((state.score / questionCount) * 100)
    : 0;
  const actionPath = state.isCompleted
    ? "/results"
    : state.isActive
      ? "/StartQuiz"
      : "/subjects";
  const actionLabel = state.isCompleted
    ? "Review your results"
    : state.isActive
      ? "Continue quiz"
      : "Choose a subject";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wide text-indigo-600">
                  STUDENT DASHBOARD
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Ready to learn?
                </h1>
                <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                  Pick up where you left off and keep building your skills.
                </p>
              </div>
              <Link
                to="/student/profile"
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                View profile
                <span aria-hidden="true">→</span>
              </Link>
            </div> */}

            <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200/60 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border-36 border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-32 right-1/4 -z-10 h-64 w-64 rounded-full bg-violet-400/20 blur-2xl"
              />
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-50 ring-1 ring-inset ring-white/20">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    {state.isCompleted
                      ? "Quiz completed"
                      : state.isActive
                        ? "In progress"
                        : "Your next challenge"}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    JavaScript Fundamentals
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                    Build confidence with variables, data types, and core
                    JavaScript concepts in a quick knowledge check.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-indigo-100">
                    <span className="inline-flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12h6m-6 4h6m2.25-12.5H6.75A2.25 2.25 0 0 0 4.5 5.75v12.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V5.75a2.25 2.25 0 0 0-2.25-2.25Z"
                        />
                      </svg>
                      {questionCount} questions
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 7v5l3 2"
                        />
                      </svg>
                      15 minutes
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"
                        />
                      </svg>
                      Multiple choice
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                  <Link
                    to={actionPath}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
                  >
                    {actionLabel}
                    <span aria-hidden="true">→</span>
                  </Link>
                  <p className="text-xs text-indigo-100">
                    {state.isCompleted
                      ? "See how you performed"
                      : "Take it at your own pace"}
                  </p>
                </div>
              </div>
            </section>

            <section
              aria-label="Quiz overview"
              className="grid gap-4 sm:grid-cols-3"
            >
              <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Questions in quiz
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {questionCount}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                      />
                    </svg>
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Covering JavaScript fundamentals
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Your progress
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {answeredCount}
                      <span className="text-lg font-semibold text-slate-400">
                        {" "}
                        / {questionCount}
                      </span>
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8v-6"
                      />
                    </svg>
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Quiz questions answered"
                  aria-valuemin="0"
                  aria-valuemax={questionCount}
                  aria-valuenow={answeredCount}
                  className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all"
                    style={{
                      width: `${questionCount ? (answeredCount / questionCount) * 100 : 0}%`,
                    }}
                  />
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {state.isCompleted ? "Latest score" : "Quiz status"}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {state.isCompleted ? `${scorePercentage}%` : "Ready"}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  {state.isCompleted
                    ? `${state.score} correct answers`
                    : state.isActive
                      ? "Your quiz is in progress"
                      : "A new challenge is waiting"}
                </p>
              </article>
            </section>

            <div className="grid items-start gap-6 lg:grid-cols-5">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      {state.isCompleted
                        ? "Your performance"
                        : "A little progress goes a long way"}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {state.isCompleted
                        ? "A quick breakdown of your latest attempt."
                        : "Take the quiz to see your results and track your learning."}
                    </p>
                  </div>
                  {state.isCompleted && (
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-700">
                      {scorePercentage}% score
                    </span>
                  )}
                </div>

                {state.isCompleted ? (
                  <div className="mt-6 space-y-5">
                    {[
                      {
                        label: "Correct answers",
                        value: state.score,
                        color: "bg-emerald-500",
                      },
                      {
                        label: "Incorrect answers",
                        value: state.totalWrong - state.totalUnanswered,
                        color: "bg-rose-400",
                      },
                      {
                        label: "Unanswered",
                        value: state.totalUnanswered,
                        color: "bg-slate-300",
                      },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-600">
                            {item.label}
                          </span>
                          <span className="font-semibold text-slate-800">
                            {item.value}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${item.color}`}
                            style={{
                              width: `${questionCount ? (item.value / questionCount) * 100 : 0}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <Link
                      to="/results"
                      className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                    >
                      Review every answer
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-col gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                        <svg
                          aria-hidden="true"
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8v4l2.5 2.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="font-semibold text-slate-800">
                          {state.isActive
                            ? "Your attempt is underway"
                            : "Ready when you are"}
                        </p>
                        <p className="mt-1 text-sm leading-5 text-slate-500">
                          {state.isActive
                            ? `${answeredCount} of ${questionCount} questions answered so far.`
                            : "Set aside 15 minutes and give the JavaScript quiz a try."}
                        </p>
                      </div>
                    </div>
                    <Link
                      to={actionPath}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                      {actionLabel}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                      />
                    </svg>
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-900">Study tip</h2>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Make each practice count
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Read each question carefully before choosing an answer. After
                  you finish, review any missed questions to strengthen your
                  understanding.
                </p>
                <Link
                  to="/results"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                >
                  {state.isCompleted ? "Go to your results" : "Explore results"}
                  <span aria-hidden="true">→</span>
                </Link>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashBoard;
