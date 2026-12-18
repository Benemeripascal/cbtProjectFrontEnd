import React, { useEffect } from "react";
import { ContextProvider } from "../Context/ContextApi";
import TimeFormat from "./utlility/TImerFormatter";
import { LoadingAlert, successAlert, errorAlert } from "./AlertComponent/Alert";
import { useParams } from "react-router-dom";
import { fetch_records } from "../api/FetchApi";
import { Auth_login } from "../Context/LoginContent";
function TimerBar() {
  const { state, dispatch } = ContextProvider();
  const { subjectID } = useParams();
  const authenticate = Auth_login();
  let QUIZ_ID = subjectID;
  const ATTEMPT_STORAGE_KEY = `quiz-attempt:${QUIZ_ID}`;
 const DRAFT_STORAGE_KEY = `quiz-draft:${QUIZ_ID}`;
  async function checkExpired() {
    try {
      LoadingAlert(
        "Submitting Exam...",
        "Please wait while we submit your answers.",
      );

      const savedAttemptText = localStorage.getItem(ATTEMPT_STORAGE_KEY);
      if (savedAttemptText == null) {
        window.location.reload();
        return;
      }
      const request = await fetch_records(
        `/api/attempts/${savedAttemptText}`,
        {
          method: "GET",
        },
        authenticate.dispatch,
        authenticate.state.accessToken,
      );
      if (!request.ok) {
        throw new Error("failed to laod the results");
      }
      const response_data = await request.json();
    

      successAlert(
        "Exam Submitted",
        "Your answers have been submitted successfully.",
      );
      if (
        response_data.attempt.status === "expired" ||
        response_data.attempt.status === "submitted"
      ) {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
          localStorage.removeItem(ATTEMPT_STORAGE_KEY);
        const payload = {
          answers: {},
          question: [],
          Result: response_data.result || {},
          currentQuestion: 0,
          isCompleted: true,
          timeLeft: 0,
        };
        console.log("Quiz submitted successfully:", response_data);
        dispatch({
          type: "COMPLETED",
          payload: payload,
        });
      }
    } catch (error) {
      console.error("Error checking exam status:", error);
      errorAlert("Failed", "Something went wrong");
    }
  }

  useEffect(() => {
    let interval;
    if (state.timer > 0) {
      interval = setInterval(() => {
        dispatch({
          type: "TIMER",
        });
      }, 1000);
    } else {
     
      setTimeout(() => {
        checkExpired();
      }, 1000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [state.timer]);

  function timeColor() {
    if (state.timer > 120) return "text-indigo-500";

    if (state.timer > 60) return "text-black";
    return "text-red-400";
  }

  return (
    <div>
      <p className="text-xs text-slate-500">Time Left</p>
      <p
        className={`font-bold text-lg 
        ${timeColor()}
        `}
      >
        {TimeFormat(state.timer)}
      </p>
    </div>
  );
}

export default TimerBar;
