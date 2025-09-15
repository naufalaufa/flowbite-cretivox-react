import { Navigate, createBrowserRouter } from "react-router-dom";
import { Error, LoginPin3 } from "../pages";

const PUBLIC_ROUTER = createBrowserRouter([
  {
    index: true,
    path: "/login",
    name: "login",
    errorElement: <Error />,
    element: <LoginPin3 />,
  },
  {
    index: false,
    path: "*",
    name: "Not Found",
    key: "*",
    element: <Navigate to="/login" />,
  },
]);

export default PUBLIC_ROUTER;
