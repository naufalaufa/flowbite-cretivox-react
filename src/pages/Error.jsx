import { Button } from "antd";
import { useNavigate, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen grid place-content-center">
      <div>{error.error.message}</div>
      <Button
        onClick={() => navigate("/login")}
        className="my-5 bg-blue-700 text-white"
      >
        Go To Login
      </Button>
    </div>
  );
};

export default Error;
