import { Navigate, createBrowserRouter } from "react-router-dom";
import { Dashboard } from "../pages";
import Error from "../pages/Error";

const PRIVATE_ROUTER = createBrowserRouter([
  {
    path: "/",
    name: "dashboard",
    element: <Dashboard />,
    errorElement: <Error />,
  },
  {
    index: false,
    path: "*",
    name: "Not Found",
    key: "*",
    element: <Navigate to="/" />,
  },
]);

export default PRIVATE_ROUTER;
