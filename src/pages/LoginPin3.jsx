import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import { message } from "antd";
import CryptoJS from "crypto-js";

const LoginPin2 = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [tokenPin, setTokenPin] = useState("");

  const correctPin = "282004";
  const secretKey = "secret-key";

  const encryptToken = (token) => {
    return CryptoJS.AES.encrypt(token, secretKey).toString();
  };

  const decryptToken = (encryptedToken) => {
    const bytes = CryptoJS.AES.decrypt(encryptedToken, secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const pin = e.target.elements.pin.value;

    if (pin === correctPin) {
      const token = "boraxcahayaaprilianolehner";
      const encryptedToken = encryptToken(token);
      setLoggedIn(true);
      setError("");
      setTokenPin(correctPin);
      localStorage.setItem("token", encryptedToken);
      localStorage.setItem("pin", tokenPin);
      message.success("Success Login");
    } else {
      setError("Invalid PIN");
      message.error("Invalid PIN");
    }
  };

  useEffect(() => {
    const encryptedToken = localStorage.getItem("token");
    if (encryptedToken) {
      const decryptedToken = decryptToken(encryptedToken);
      console.log("Decrypted Token:", decryptedToken);
    }
  }, []);

  return (
    <div className="min-h-screen grid place-content-center  ">
      {!loggedIn ? (
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-md shadow-md"
        >
          <h1 className="my-5 font-bold text-4xl">Login Pin</h1>
          <label htmlFor="pin" className="font-bold mx-1">
            PIN:
          </label>
          <input
            type="password"
            id="pin"
            placeholder="6 Digit ( Number )"
            name="pin"
            className="border outline-none p-2 rounded-md my-5"
          />
          <div className="text-white">
            <button
              className="bg-blue-500 p-2 rounded-md shadow-sm shadow-slate-500 w-full hover:bg-black hover:text-white"
              type="submit"
            >
              Login
            </button>
          </div>
          {error && <div style={{ color: "red" }}>{error}</div>}
        </form>
      ) : (
        <Dashboard />
      )}
    </div>
  );
};

export default LoginPin2;
