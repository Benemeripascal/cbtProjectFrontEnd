import { useEffect, useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import SiderBar from "./Aside";
import Header from "./conf/Header";
import { Link } from "react-router-dom";
import { Auth_login } from "../Context/LoginContent";
import { fetch_records } from "../api/FetchApi";
import TimeFormat from "./utlility/TImerFormatter";

const statuses = ["all", "in-progress", "submitted", "expired"];

const statusStyles = {
  in_progress: "bg-amber-50 text-amber-700 ring-amber-600/20",
  submitted: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  expired: "bg-rose-50 text-rose-700 ring-rose-600/20",
};


const statusLabels = {
  "in-progress": "in-progress",
  submitted: "Submitted",
  expired: "Expired",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function StatusBadge({ status }) {

  const label = statusLabels[status] ?? "Unknown";

  const style =
    statusStyles[status] ?? "bg-slate-100 text-slate-600 ring-slate-500/20";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${style}`}
    >
      {label}
    </span>
  );
}
function ActionBadge({ status }) {
  const view_continue = status.status === "in-progress";
  const icon = view_continue ? "fa fa-arrow-circle-right" : "fa fa-eye";
  const colorAction = view_continue
    ? " text-amber-700 text-sm"
    : "text-emerald-700  text-sm";
  return view_continue ? (
    <Link to={`/StartQuiz/${status.examID._id}`} className={colorAction}>
      <i className={icon}></i>
    </Link>
  ) : (
    <Link to={`/result/${status.examID._id}`} className={colorAction}>
      <i className={icon}></i>
    </Link>
  );
}

function DataTable_com() {
  const authenticate = Auth_login();
  const [activeStatus, setActiveStatus] = useState("all");
  const [attempts, setattempts]= useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    async function FetchQuiz_attempt() {
      try {
        const quizAttempt = await fetch_records(
          `/api/All_Attempt`,
          {
            method: "Get",
          },
          authenticate.dispatch,
          authenticate.state.accessToken,
        );

        if (!quizAttempt.ok) {
          throw new Error("Something went wrong");
        }
        const attemptData = await quizAttempt.json();
    
        setattempts(attemptData.formatted);

      } catch (error) {
        console.log(error.message);
      }
    }
    FetchQuiz_attempt();
  }, []);

  const counts = useMemo(
    () => ({
      all: attempts.length,
      "in-progress": attempts.filter((item) => item.status === "in-progress")
        .length,
      submitted: attempts.filter((item) => item.status === "submitted").length,
      expired: attempts.filter((item) => item.status === "expired").length,
    }),
    [attempts],
  );

  const filteredAttempts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return attempts.filter((attempt) => {
      const matchesStatus =
        activeStatus === "all" || attempt.status === activeStatus;

      const matchesSearch =
        !query ||
        `${attempt.examID.title ?? ""} ${attempt.examID.code ?? ""}`
          .toLowerCase()
          .includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [activeStatus, attempts, search]);

  const columns = [
    {
      name: "QUIZ",
      selector: (row) => row.examID.title,
      sortable: true,
      grow: 2,
      cell: (row) => (
        <div className="py-3">
          <p className="font-semibold text-slate-900">{row.examID.title}</p>
          <p className="mt-1 text-sm text-slate-500">{row.examID.code}</p>
        </div>
      ),
    },
    {
      name: "STARTED",
      selector: (row) => row.startTime,
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-slate-600">
          {formatDate(row.startTime)}
        </span>
      ),
    },
    {
      name: "DURATION",
      selector: (row) => row.examID.duration,
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-slate-600">
          {row.examID.duration == null
            ? "—"
            : `${TimeFormat(row.examID.duration)} min`}
        </span>
      ),
    },
    {
      name: "STATUS",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      name: "ACTION",
      selector: (row) => row.status,
      cell: (row) => <ActionBadge status={row} />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <div className="flex min-h-[calc(100vh-72px)]">
        <SiderBar />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <p className="text-sm font-semibold text-indigo-600">LEARNING</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                My quiz activity
              </h1>
              <p className="mt-2 text-slate-500">
                Track your active, completed, and expired quiz attempts.
              </p>
            </div>

            <section
              aria-label="Quiz attempt counts"
              className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {statuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveStatus(status)}
                  aria-pressed={activeStatus === status}
                  className={`rounded-xl border bg-white p-4 text-left transition hover:border-indigo-300 ${
                    activeStatus === status
                      ? "border-indigo-500 ring-2 ring-indigo-100"
                      : "border-slate-200"
                  }`}
                >
                  <span className="text-sm text-slate-500">
                    {status === "all" ? "All quizzes" : statusLabels[status]}
                  </span>
                  <span className="mt-1 block text-2xl font-bold text-slate-900">
                    {counts[status]}
                  </span>
                </button>
              ))}
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <h2 className="font-semibold text-slate-900">Quiz attempts</h2>
                <label className="sr-only" htmlFor="quiz-search">
                  Search quizzes
                </label>
                <input
                  id="quiz-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search quizzes..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-xs"
                />
              </div>

              <DataTable
                columns={columns}
                data={filteredAttempts}
                keyField="id"
                pagination
                paginationPerPage={8}
                paginationRowsPerPageOptions={[8, 15, 25]}
                highlightOnHover
                persistTableHead
                responsive
                noDataComponent={
                  <div className="px-6 py-12 text-center">
                    <p className="font-medium text-slate-700">
                      No quiz attempts found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or status filter.
                    </p>
                  </div>
                }
                customStyles={{
                  headRow: {
                    style: {
                      minHeight: "48px",
                      backgroundColor: "#f8fafc",
                      borderBottom: "1px solid #e2e8f0",
                    },
                  },
                  headCells: {
                    style: {
                      color: "#64748b",
                      fontSize: "11px",
                      fontWeight: "700",
                      letterSpacing: "0.06em",
                    },
                  },
                  rows: {
                    style: {
                      minHeight: "68px",
                      borderBottom: "1px solid #f1f5f9",
                    },
                  },
                }}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DataTable_com;
