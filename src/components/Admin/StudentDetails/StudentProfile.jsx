import Header from "../../conf/Header";
import SiderBar from "../../Aside";
import { Link } from "react-router-dom";

const student = {
  name: "Alex Morgan",
  initials: "AM",
  email: "alex.morgan@example.com",
  phone: "+1 (555) 014-2846",
  studentId: "STU-2025-0184",
  course: "Computer Science",
  year: "Year 2",
  joined: "September 2024",
};

const recentActivity = [
  {
    subject: "Biology",
    score: "92%",
    scoreValue: 92,
    date: "Today",
    colorClass: "bg-emerald-500",
    textClass: "text-emerald-700",
  },
  {
    subject: "Mathematics",
    score: "84%",
    scoreValue: 84,
    date: "Yesterday",
    colorClass: "bg-indigo-500",
    textClass: "text-indigo-700",
  },
  {
    subject: "Chemistry",
    score: "76%",
    scoreValue: 76,
    date: "Oct 12, 2025",
    colorClass: "bg-amber-500",
    textClass: "text-amber-700",
  },
];

const statistics = [
  {
    label: "Quizzes completed",
    value: "18",
    note: "Across 4 subjects",
    icon: "✓",
    iconClass: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Average score",
    value: "84%",
    note: "You're doing great",
    icon: "↗",
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Learning streak",
    value: "5 days",
    note: "Keep it going",
    icon: "✦",
    iconClass: "bg-amber-50 text-amber-600",
  },
];

function StudentProfile() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6 lg:space-y-7">
            {/* <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-indigo-600">STUDENT PORTAL</p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  My profile
                </h1>
                <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                  Your account details and learning journey, all in one place.
                </p>
              </div>
              <Link
                to="/results"
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                View all results
                <span aria-hidden="true">→</span>
              </Link>
            </div> */}

            <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-indigo-600 to-violet-600 p-5 text-white shadow-lg shadow-indigo-200/60 sm:p-8 lg:p-9">
              <div aria-hidden="true" className="absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border-36 border-white/10" />
              <div aria-hidden="true" className="absolute -bottom-32 right-1/4 -z-10 h-64 w-64 rounded-full bg-violet-400/20 blur-2xl" />
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center max-sm:flex-col gap-4 sm:gap-6 max-sm:text-center">
                  <div className="relative shrink-0">
                    <div
                      aria-label={`${student.name} profile avatar`}
                      className="flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white/25 bg-white text-2xl font-bold text-indigo-700 shadow-lg sm:h-24 sm:w-24 sm:text-3xl"
                    >
                      {student.initials}
                      {/* <img src="" alt="img" /> */}
                    </div>
                    <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-4 border-indigo-600 bg-emerald-400" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-indigo-50 ring-1 ring-inset ring-white/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      Active student
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                      {student.name}
                    </h2>
                    <p className="mt-1 text-sm text-indigo-100 sm:text-base">
                      {student.course} <span className="mx-1.5 text-white/50">·</span> {student.year}
                    </p>
                  </div>
                </div>
                <div className="border-t border-white/20 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                    Student ID
                  </p>
                  <p className="mt-1 font-semibold tracking-wide">{student.studentId}</p>
                  <p className="mt-3 text-sm text-indigo-100">Member since {student.joined}</p>
                </div>
              </div>
            </section>

            <section aria-label="Learning statistics" className="grid gap-4 sm:grid-cols-3">
              {statistics.map((statistic) => (
                <div
                  key={statistic.label}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-medium text-slate-500">{statistic.label}</p>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${statistic.iconClass}`}>
                      {statistic.icon}
                    </span>
                  </div>
                  <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                    {statistic.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{statistic.note}</p>
                </div>
              ))}
            </section>

            <div className="grid items-start gap-6 lg:grid-cols-5">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-900">Personal information</h2>
                    <p className="mt-0.5 text-sm text-slate-500">Your account details</p>
                  </div>
                </div>
                <dl className="divide-y divide-slate-100">
                  {[
                    ["Email address", student.email],
                    ["Phone number", student.phone],
                    ["Study year", student.year],
                    ["Joined", student.joined],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      <dt className="text-sm text-slate-500">{label}</dt>
                      <dd className="break-all text-sm font-semibold text-slate-800 sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8v-6m4 6V4" />
                      </svg>
                    </span>
                    <div>
                      <h2 className="font-bold text-slate-900">Recent quiz activity</h2>
                      <p className="mt-0.5 text-sm text-slate-500">Your latest scores</p>
                    </div>
                  </div>
                  <Link to="/results" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                    See all
                  </Link>
                </div>
                <ul className="space-y-5">
                  {recentActivity.map((activity) => (
                    <li key={activity.subject}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-slate-800">{activity.subject}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{activity.date}</p>
                        </div>
                        <span className={`text-sm font-bold ${activity.textClass}`}>{activity.score}</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={`${activity.subject} score`}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow={activity.scoreValue}
                        className="h-2 overflow-hidden rounded-full bg-slate-100"
                      >
                        <div
                          className={`h-full rounded-full transition-all ${activity.colorClass}`}
                          style={{ width: `${activity.scoreValue}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default StudentProfile;
