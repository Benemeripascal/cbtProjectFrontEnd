import SiderBar from "./Aside";

import Result from "./Result";
import { useNavigate, useParams } from "react-router-dom";
import Header from "./conf/Header";
import { fetch_records } from "../api/FetchApi";
import { useEffect, useState } from "react";
import { Auth_login } from "../Context/LoginContent";

const EXAM_URL = "/api/get_result";
function QuizResult() {
  const navigate = useNavigate();
 
  const [getResult, setResult] = useState({});
  function goBack() {
    navigate("/quiz");
  }
  const { id: ExamID } = useParams();
  const authenticate = Auth_login();

  async function fetchdata() {
    try {
      const examRequest = await fetch_records(
        `${EXAM_URL}/${ExamID}`,
        {
          method: "GET",
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      );

      if (!examRequest.ok) {
        throw new Error("failed to load exams");
      }
      const responses = await examRequest.json();

      if (responses.sent) {
        let result = responses.result;
        setResult((prev) => (prev.result = { result }));
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchdata();
  }, []);
  return (
    <>
      <div className="bg-slate-50 text-slate-800">
        <Header />
        <div className="flex min-h-[calc(100vh-72px)]">
          <SiderBar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
            
              {Object.keys(getResult).length > 0 ? (
                <Result state={getResult} />
              ) : (
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-9">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-red-400 text-sm font-medium">
                      No Results Found dd
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2"></h2>
                  <p className="text-slate-500 mb-7">
                    You haven't taken any quiz yet.
                  </p>
                  <button
                    onClick={goBack}
                    className="flex items-center gap-2 px-2 sm:px-6 py-2 border-2 border-indigo-500 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition"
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
                    <span className="hidden sm:block">Take a Quiz</span>
                  </button>
                </section>
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default QuizResult;
