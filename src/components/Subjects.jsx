import { Link } from "react-router-dom";
import SiderBar from "./Aside";
import Header from "./conf/Header";
import { useEffect, useState } from "react";
import { fetch_records } from "../api/FetchApi";
import { Auth_login } from "../Context/LoginContent";
import { subjectContext_provider } from "../Context/Subject_context";

// const subjects = [
//   {
//     name: "JavaScript",
//     description:
//       "Test your knowledge of variables, data types, and core concepts.",
//     level: "Fundamentals",
//     icon: "JS",
//     available: true,
//     accent: "bg-amber-100 text-amber-700",
//   },
//   {
//     name: "Python",
//     description:
//       "Practice Python syntax, data structures, and programming basics.",
//     level: "Core concepts",
//     icon: "Py",
//     available: false,
//     accent: "bg-blue-100 text-blue-700",
//   },
//   {
//     name: "HTML & CSS",
//     description:
//       "Review page structure, styling, and responsive design concepts.",
//     level: "Web foundations",
//     icon: "</>",
//     available: false,
//     accent: "bg-rose-100 text-rose-700",
//   },
//   {
//     name: "React",
//     description: "Explore components, props, state, and modern React patterns.",
//     level: "Frontend library",
//     icon: "Re",
//     available: false,
//     accent: "bg-cyan-100 text-cyan-700",
//   },
//   {
//     name: "Java",
//     description:
//       "Build confidence with object-oriented programming fundamentals.",
//     level: "Object-oriented",
//     icon: "Ja",
//     available: false,
//     accent: "bg-orange-100 text-orange-700",
//   },
//   {
//     name: "C++",
//     description: "Review core syntax, functions, and object-oriented concepts.",
//     level: "Systems programming",
//     icon: "C++",
//     available: false,
//     accent: "bg-indigo-100 text-indigo-700",
//   },
// ];

function Subjects() {
  
  const { state, dispatch } = Auth_login();
  const subjects_context = subjectContext_provider()
  const [subject, set_Subject] = useState([]);

  let isLoading = true;

  useEffect(() => {
    const getExam = async () => {
      try {
        const response = await fetch_records(
          "/api/get_subjects",
          {
            method: "GET",
          },
          dispatch,
          state.accessToken,
        );

        if (!response.ok) {
          throw new Error("faild to fetch Exams");
        }
        const data = await response.json();
        subjects_context.dispatch({
          type: "SAVE_SUBJECT",
          payload:data
        });
        set_Subject(data.subjects);
      } catch (error) {
        console.log(error);
      }
    };
    if (isLoading) {
     
      getExam();
    }

    return () => {
      subjects_context.dispatch({
        type: "CLOSED_SUBJECTS",
      });
      isLoading = false;
    };
   
  }, []);
const availableCount = subjects_context.state.subjects.filter(
  (subject) => subject?.isPublished,
).length;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 text-sm text-slate-500"
            >
              <Link
                to="/student/dashboard"
                className="transition hover:text-indigo-600"
              >
                Dashboard
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span className="font-medium text-slate-700">Subjects</span>
            </nav>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wide text-indigo-600">
                  EXAM LIBRARY
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Choose a programming subject
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                  Select a subject to view its exam and get started. New
                  programming exams will be added here as they become available.
                </p>
              </div>
              <p className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600">
                {availableCount} {availableCount === 1 ? "exam" : "exams"}{" "}
                available
              </p>
            </div>

            <section aria-label="Programming subjects">
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {subjects_context.state.subjects.map((subject) => {
                  const cardContent = (
                    <>
                      <div className="flex items-start justify-between gap-4">
                        <span
                          aria-hidden="true"
                          className={`flex h-12 min-w-12 items-center justify-center rounded-xl px-2 text-sm font-bold ${subject.accent}`}
                        >
                          {subject.icon}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            subject.isPublished
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {subject.isPublished ? "Available" : "Coming soon"}
                        </span>
                      </div>
                      <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          {subject.code}
                        </p>
                        <h2 className="mt-1 text-lg font-semibold text-slate-900">
                          {subject.title}
                        </h2>
                        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                          {subject.description}
                        </p>
                      </div>
                      <span
                        className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                          subject.isPublished
                            ? "text-indigo-600"
                            : "text-slate-400"
                        }`}
                      >
                        {subject.isPublished ? "Start exam" : "Coming soon"}
                        {subject.isPublished && (
                          <span aria-hidden="true">→</span>
                        )}
                      </span>
                    </>
                  );

                  return subject.isPublished ? (
                    <Link
                      key={subject._id}
                      to={`/quiz/details/${subject._id}`}
                      aria-label={`Start the ${subject.title} ${subject.code} exam`}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <article
                      key={subject._id}
                      aria-label={`${subject.title}, coming soon`}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      {cardContent}
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Subjects;
