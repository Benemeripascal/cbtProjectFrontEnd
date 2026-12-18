
import TimerBar from './TimerBar';
function ProgressBar({ currentQuestion, question }) {
    // percentage of the questions
    console.log("yes progress bar")
    const percent = Math.round((currentQuestion / question) * 100)



  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-sm sm:text-base">
              Question {currentQuestion} of {question}
            </span>

            <span className="text-sm text-slate-500 ">
              {Math.floor(percent)}%
            </span>
          </div>

          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full  bg-indigo-600 rounded-full"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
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
                d="M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>

          <TimerBar />
        </div>
      </div>
    </div>
  );
}

export default ProgressBar
