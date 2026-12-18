import { createBrowserRouter, RouterProvider } from "react-router-dom";
import QuizResult from "./components/QuizResult";
import Quiz from "./components/Quiz";
import StartQuiz from "./components/StartQuiz";
import Subjects from "./components/Subjects";
import QuizForm from "./components/Admin/QuizForm";
import Mainform from "./components/Admin/Mainform";
import CBT from "./components/Admin/StudentDetails/CBT";
import StudentProfile from "./components/Admin/StudentDetails/StudentProfile";
import DashBoard from "./components/Admin/StudentDetails/DashBoard";
import RLogin from "./components/RLogin";
import Register from "./components/Register";
import { RegisterController } from "./Form/RegisterController";
import LoginController from "./Form/LoginController";
import ScheduleForm from "./components/Admin/ScheduleForm";
import ProtectedRoutes from "./Auth/ProtectedRoute";
import DataTable_com from "./components/DataTable_Result";
function App() {
  const user = "Admin";
  const router = createBrowserRouter([
    {
      element: <ProtectedRoutes />,
      children: [
        {
          path: "/",
          element: <DashBoard />,
        },

        {
          path: "/subjects",
          element: <Subjects />,
        },
        {
          path: "/quiz/details/:subjectID",
          element: <Quiz />,
        },
        {
          path: "/StartQuiz/:subjectID",
          element: <StartQuiz />,
        },
        {
          path: "/attempt_quiz",

          element: <DataTable_com />,
        },
        {
          path: "/result/:id",
          element: <QuizResult />,
        },
        {
          path: "/settings",
          element: <Quiz />,
        },
        {
          path: "/student/profile",
          element: <StudentProfile />,
        },
        {
          path: "/student/dashboard",
          element: <DashBoard />,
        },
        {
          path: "/admin/quizform",
          element: <QuizForm />,
        },
        {
          path: "/admin/scheduleform",
          element: <ScheduleForm />,
        },

        {
          path: "/admin/dashboard",
          element: <DashBoard />,
        },
        { path: "/mainquiz", element: <Mainform /> },
      ],
    },

    { path: "/login", element: <RLogin />, action: LoginController },
    { path: "/register", element: <Register />, action: RegisterController },
  ]);

  function isAdmin() {
    if (user === "Admin") {
      return <RouterProvider router={router} />;
    } else {
      return <RouterProvider router={router} />;
    }
  }
  return isAdmin();
}

export default App;
