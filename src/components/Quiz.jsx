import SiderBar from "./Aside";

import { useNavigate, useParams } from "react-router-dom";
import Header from "./conf/Header";
import { useEffect, useState } from "react";
import { subjectContext_provider } from "../Context/Subject_context";
import { fetch_records } from "../api/FetchApi";
import { Auth_login } from "../Context/LoginContent";
import TimeFormat from "./utlility/TImerFormatter";

function Quiz() {
  const navigate = useNavigate();

  const { subjectID } = useParams();
  const subject_details = subjectContext_provider();
  const authenticate = Auth_login();
  const [s_details, set_details] = useState({});

  async function LoadExam(subjectID) {
       navigate(`/StartQuiz/${subjectID}`);
  }
  useEffect(() => {
    const controller = new AbortController();
    const get_subjectDetails = async () => {
      try {
        const details_request = await fetch_records(
          `/api/get_subject/${subjectID}`,
          {
            method: "GET",
            signal: controller.signal,
          },
          authenticate.dispatch,
          authenticate.state.accessToken,
        );

        if (!details_request.ok) {
          throw new Error("failed to get book details");
        }

        const details = await details_request.json();

        if (details_request.status == 200) {
          set_details(details.subjects);
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (subject_details.state.isLoading) {
      get_subjectDetails();
    }
    if (!subject_details.state.isLoading) {
      let id = new Set([subjectID]);
      let records = subject_details.state.subjects.find((e) => id.has(e._id));

      // let records = subject_details.state.subjects.find(
      //   (e) => e._id == subjectID,
      // );
      set_details(records);
    }
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 text-sm text-slate-500"
            >
              <span>Dashboard</span>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span className="font-medium text-slate-700">Take quiz</span>
            </nav>

            <section
              aria-labelledby="quiz-title"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-200 px-5 py-5 sm:px-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                  Exam overview
                </p>
                <h1
                  id="quiz-title"
                  className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl"
                >
                  {s_details?.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                  Review the details below before you begin. Your progress is
                  saved as you answer each question.
                </p>
              </div>

              <div className="p-5 sm:p-8">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <dt className="text-sm text-slate-500">Questions</dt>
                    <dd className="mt-1 text-lg font-semibold text-slate-900">
                      {s_details?.totalQuestions}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <dt className="text-sm text-slate-500">Time limit</dt>
                    <dd className="mt-1 text-lg font-semibold text-slate-900">
                      {TimeFormat(s_details?.duration)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <h2 className="text-base font-semibold text-slate-900">
                    Before you start
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    <li>{s_details?.description}</li>
                    <li>Find a quiet place where you can focus.</li>
                    <li>
                      Keep an eye on the timer while you work through the
                      questions.
                    </li>
                    <li>Your answers are saved automatically as you go.</li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => navigate("/student/dashboard")}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => LoadExam(subjectID)}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Start quiz
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Quiz;
