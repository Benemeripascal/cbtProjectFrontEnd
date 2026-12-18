import questions from "../components/Data";

const initialState = {
  questions: [],
  records: {},
  score: 0,
  isActive: false,
  isCompleted: false,
  timer: 0,
  totalWrong: 0,
  totalUnanswered: 0,
  answers: {},
  result: {},
  currentQuestion: 0,
};

function FuncReducer(state, action) {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...state,
        isActive: true,
        isCompleted: false,
        questions: action.payload?.questions||[],
        records: action.payload,
        timer: action.timer,
      };
    case "RESTORE_QUIZ":
      return {
        ...state,
        answers: action.payload.answers,
        questions: action.payload.question,
        timer: action.payload.timeLeft,
        currentQuestion: action.payload.currentQuestion,
        isCompleted: action.payload.isCompleted ?? false,
        isActive: !action.payload.isCompleted,
        result: action.payload.result || {},
      };
    case "SELECT_SINGLE":
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.questionId]: action.payload.userAnswer,
        },
      };
    case "MULTI_SELECT":
      const currentAnswers = state.answers[action.payload.questionId] || [];
      const isSelected = currentAnswers.includes(action.payload.userAnswer);
      if (isSelected) {
        let remaining = currentAnswers.filter(
          (e) => e !== action.payload.userAnswer,
        );
        return {
          ...state,
          answers: {
            ...state.answers,
            [action.payload.questionId]: remaining,
          },
        };
      }

      if (currentAnswers.length >= action.payload.answerLimit) {
        return state;
      }
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.questionId]: [
            ...currentAnswers,
            action.payload.userAnswer,
          ],
        },
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestion: state.currentQuestion + 1,
      };
    case "PREVIOUS_QUESTION":
      return {
        ...state,
        currentQuestion: state.currentQuestion - 1,
      };
    case "TIMER":
      if (state.isActive) {
        return {
          ...state,
          timer: state.timer - 1,
        };
      }
      return state;
    case "COMPLETED":
      return {
        ...state,
        score: action.payload?.Result?.score,
        result: action.payload?.Result,
        isCompleted: action.payload?.isCompleted ?? true,
        isActive: false,
      };

    default:
      return state;
  }
}

// login controller
const initial_Login = {
  userID: null,
  email: null,
  accessToken: null,
  isLoading: true,
  isAuthenticated: false,
};
const subject_initial = {
  isLoading: true,
  subjects: [],
};
export function subject_Reducer(state, action) {
  switch (action.type) {
    case "Get_SUBJECTS":
      return {
        ...state,
        isLoading: true,
      };
    case "SAVE_SUBJECT":
      return {
        ...state,
        subjects: action.payload.subjects,
      };
    case "CLOSED_SUBJECTS":
      return {
        ...state,
        isLoading: false,
      };

    default:
      return state;
  }
}

export function Auth_Reducer(state, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        userID: action.payload.userID,
        email: action.payload.email,
        accessToken: action.payload.accessToken,
        isAuthenticated: true,
        isLoading: false,
      };
    case "LOGOUT":
      return {
        ...state,
        userID: null,
        accessToken: null,
        email: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case "REFRESH_TOKEN":
      return {
        ...state,
        userID: action.payload.userID,
        email: action.payload.email,
        isAuthenticated: true,
        accessToken: action.payload.accessToken,
        isLoading: false,
      };

    default:
      return state;
  }
}

export { initialState, FuncReducer, initial_Login, subject_initial };
