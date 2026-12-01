import { useState } from "react";
import Button from "../ui/Button";

const Popup = ({ mode, onClose, onModeChange }) => {
  let isSignUp = mode === "sign-up";

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [error, setError] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");

  function handlePropagation(e) {
    e.stopPropagation();
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Handle form submission logic here
    if (email.trim() === "") {
      setError("Please enter your Email");
    } else if (password === "") {
      setError("Please enter your Password");
    } else if (isSignUp && confirmPassword === "") {
      setError("Please confirm your Password");
    } else if (isSignUp && password !== confirmPassword) {
      setError("Passwords do not match");
    } else {
      setError("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      alert(`Form submitted successfully! ${email}`);
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center bg-transparent backdrop-blur-lg"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-xl flex-col items-center justify-center bg-white px-8 py-12"
        onClick={handlePropagation}
      >
        <Button text="Close" style="absolute top-5 right-5" onClick={onClose} />
        <h1 className="mt-8 text-center text-3xl font-semibold tracking-tight">
          {isSignUp ? "Create your account" : "Sign in to your account"}
        </h1>
        {isSignUp ? (
          <Button
            text="Already Have Account? Click here"
            variant="black"
            style="mt-2"
            onClick={() => {
              onModeChange("sign-in");
            }}
          />
        ) : (
          <Button
            text="Don't have a Account? Sign up Now!"
            variant="black"
            style="mt-2"
            onClick={() => {
              onModeChange("sign-up");
            }}
          />
        )}
        <form
          className="mt-16 flex w-full flex-col items-start gap-4"
          noValidate
        >
          <label htmlFor="email" className="flex flex-col w-full">
            <input
              type="email"
              id="email"
              placeholder="Enter your Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="focus:ring-primary rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:outline-none"
            />
          </label>
          <label htmlFor="password" className="flex w-full flex-col">
            <input
              type="password"
              id="password"
              placeholder="Enter your Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="focus:ring-primary rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:outline-none"
            />
          </label>
          {isSignUp && (
            <label htmlFor="confirm-password" className="flex w-full flex-col">
              <input
                type="password"
                id="confirm-password"
                placeholder="Confirm your Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
                className="focus:ring-primary rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:outline-none"
              />
            </label>
          )}
          <Button

            text="Forget Your Password? Click here"
            variant="black"
            
          />

          {error && <p className="text-red-400">{error}</p>}

          <Button
            text={isSignUp ? "Sign up" : "Sign in"}
            btnType="submit"
            onClick={handleSubmit}
            style="w-full"
          />
          <div className="mt-8 flex w-full flex-col gap-2">
            <p>Or {isSignUp ? "sign up" : "sign in"} with</p>
            <Button text="Google" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Popup;
