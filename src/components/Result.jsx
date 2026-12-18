import { memo } from "react";
function Result({ state }) {
 
  const result = state?.result ?? {};
  const questions = Array.isArray(result.compute_result)
    ? result.compute_result
    : [];
  const percentage = Math.floor(result.percentage)
  
  function getAnswer(option, key) {
    const answers = option[key];
    return Array.isArray(answers) && answers.length ? answers.join(", ") : "—";
  }

  function getStatus(option) {
    if (option.isCorrect) return "Correct";
    if (option.selectedAnswers?.length) return "Incorrect";
    return "Not answered";
  }

  function statusClasses(status) {
    if (status === "Correct") return "bg-emerald-50 text-emerald-700";
    if (status === "Incorrect") return "bg-rose-50 text-rose-700";
    return "bg-slate-100 text-slate-600";
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          Quiz results
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Review your answers
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Check your responses and see the correct answers.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-semibold text-slate-900">Your score</h2>

          <div className="my-6 flex justify-center">
            <div
              className="flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#4f46e5 ${percentage}%, #e2e8f0 ${percentage}%)`,
              }}
              role="img"
              aria-label={`Score: ${percentage}%`}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-bold text-slate-900">
                  {result.score ?? 0}/{result.totalMarks ?? 0}
                </span>
                <span className="text-sm text-slate-500">{percentage}%</span>
              </div>
            </div>
          </div>

          <dl className="space-y-3 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">Correct</dt>
              <dd className="font-semibold text-emerald-700">
                {result.correctAnswersCount ?? 0}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">Incorrect</dt>
              <dd className="font-semibold text-rose-700">
                {result.incorrectAnswersCount ?? 0}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">Not answered</dt>
              <dd className="font-semibold text-slate-700">
                {result.unansweredCount ?? 0}
              </dd>
            </div>
          </dl>
        </aside>

        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Question review
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {questions.length}{" "}
              {questions.length === 1 ? "question" : "questions"}
            </p>
          </div>

          {questions.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              No question-by-question details were returned for this attempt.
            </p>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-170 text-left text-sm">
                  <thead>
                    <tr className="border-y border-slate-100 text-xs uppercase tracking-wide text-slate-500">
                      <th className="px-4 py-3 font-semibold">Question</th>
                      <th className="px-4 py-3 font-semibold">Your answer</th>
                      <th className="px-4 py-3 font-semibold">
                        Correct answer
                      </th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {questions.map((option, index) => {
                      const status = getStatus(option);
                      return (
                        <tr key={option.id ?? index} className="align-top">
                          <td className="max-w-xs px-4 py-4 font-medium text-slate-900">
                            {option.main_question}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {getAnswer(option, "selectedAnswers")}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {getAnswer(option, "correctAnswers")}
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(status)}`}
                            >
                              {status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {questions.map((option, index) => {
                  const status = getStatus(option);
                  return (
                    <article
                      key={option.id ?? index}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <h3 className="font-medium text-slate-900">
                          {option.main_question}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(status)}`}
                        >
                          {status}
                        </span>
                      </div>
                      <dl className="space-y-2 text-sm">
                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Your answer
                          </dt>
                          <dd className="mt-0.5 wrap-break-word text-slate-700">
                            {getAnswer(option, "selectedAnswers")}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Correct answer
                          </dt>
                          <dd className="mt-0.5 wrap-break-word text-slate-700">
                            {getAnswer(option, "correctAnswers")}
                          </dd>
                        </div>
                      </dl>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default memo(Result);