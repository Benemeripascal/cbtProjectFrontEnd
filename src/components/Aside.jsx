import { Link } from "react-router-dom";
import { useState, memo } from "react";

function SiderBar() {
  console.log("sideBar");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <aside className="sidebar md:block w-60 lg:w-64 bg-white border-r border-slate-200 p-5 max-md:fixed  -left-125 max-md:min-h-[calc(100vh-72px)]">
      <nav className="space-y-2 sticky top-27">
        <Link
          to="/student/dashboard"
          state={{ from: "/student/dashboard" }}
          className="flex items-center gap-4 px-4 py-3 rounded-xl bg-indigo-50 text-indigo-600 font-medium"
        >
          <i className=" fa fa-home"></i>
          <p> Dashboard</p>
        </Link>

        <Link
          to="/admin/quizform"
          state={{ from: "/admin/quizform" }}
          className="flex items-center gap-4 px-4 py-3 rounded-xl bg-indigo-50 text-indigo-600 font-medium"
        >
          <i className=" fa fa-home"></i>
          <p> Add Quiz</p>
        </Link>
        <div className="flex items-center gap-4 px-4 py-3 rounded-xl font-medium">
          <div className="relative w-full">
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="sidebar-pages-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex w-full items-center justify-between text-left text-slate-600 hover:text-indigo-600"
            >
              <span>Pages</span>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className={`h-5 w-5 transition-transform ${isMenuOpen ? "rotate-180" : ""}`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>
            {isMenuOpen && (
              <div id="sidebar-pages-menu" className="mt-2 space-y-1 pl-3">
                <Link
                  to="/student/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 transition"
                >
                  Dashboard
                </Link>
                <Link
                  to="/student/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 transition"
                >
                  Profile
                </Link>
                <Link
                  to="/mainquiz"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 transition"
                >
                  Add Subjects
                </Link>
              </div>
            )}
          </div>
        </div>
        <Link
          to="/subjects"
          state={{ from: "/subjects" }}
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h6m-6 4h6M9 8h6m2.25-4.5h-10.5A2.25 2.25 0 0 0 4.5 5.75v12.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V5.75a2.25 2.25 0 0 0-2.25-2.25Z"
            />
          </svg>
          Subjects
        </Link>

        <Link
          to="/attempt_quiz"
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 13.5h4.5V21H3v-7.5Zm6.75-6h4.5V21h-4.5V7.5ZM16.5 3h4.5v18h-4.5V3Z"
            />
          </svg>
          My Quiz
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 6h3m-3 12h3M6 10.5v3m12-3v3M7.757 7.757l2.121 2.121m4.244 4.244 2.121 2.121m0-8.486-2.121 2.121m-4.244 4.244-2.121 2.121"
            />
          </svg>
          Settings
        </Link>
      </nav>
    </aside>
  );
}
export default memo(SiderBar);
