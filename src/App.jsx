import { RouterProvider } from "react-router-dom";
import { PRIVATE_ROUTER, PUBLIC_ROUTER } from "./routers";
import { Suspense } from "react";
import Loading from "./components/Loading";

const App = () => {
  const tokenLoginAuth = localStorage.getItem("token");

  return (
    <>
      {!tokenLoginAuth ? (
        <Suspense fallback={<Loading />}>
          <RouterProvider router={PUBLIC_ROUTER} />
        </Suspense>
      ) : (
        <Suspense fallback={<Loading />}>
          <RouterProvider router={PRIVATE_ROUTER} />
        </Suspense>
      )}
    </>
  );
};

export default App;
