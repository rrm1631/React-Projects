import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
// import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";

const social = [
  { link: "/google.com", icon: FcGoogle, color: "" },
  { link: "/google.com", icon: FaFacebook, color: "text-sky-800" },
  { link: "/google.com", icon: FaGithub, color: "text-black" },
  { linklink: "/google.com", icon: FaLinkedin, color: "text-sky-900" },
];

const Login = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);

  // LOGIN STATE
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // SIGNUP STATE
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpUsername, setSignUpUsername] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/login", {
        username: loginUsername,
        password: loginPassword,
      });

      // Save token
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", loginUsername);
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Login failed!");
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/register", {
        email: signUpEmail,
        username: signUpUsername,
        password: signUpPassword,
        role: "user",
      });

      alert("Registration successful! You can now login.");
      setIsSignUp(false);
    } catch (err) {
      console.log(err.response);
      console.error(err.response?.data || err.message);
      alert("Registration failed!");
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center relative `}>
      <div className="relative w-[900px] h-[520px] text-white rounded-2xl shadow-xl overflow-hidden">
        {/* FORM */}
        <div
          className={`absolute inset-0 flex transition-transform duration-700 ease-in-out
                           `}
        >
          {/* Sign In */}
          <div className="w-1/2 p-12 flex flex-col justify-center backdrop-blur-xl border border-white/30">
            <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>

            {/* Social Links */}
            <div className="flex gap-3 mb-4 justify-center">
              {social.map(({ link, icon: Icon, color }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full border bg-white border-gray-200 hover:bg-gray-100 ${color} text-2xl`}
                >
                  <Icon />
                </a>
              ))}
            </div>

            <p className="text-sm text-center mb-4">
              Login using your email and password.
            </p>

            <form className="flex flex-col" onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Username"
                className="border-none bg-gray-200 rounded-md p-2 mb-3 focus:outline-none text-cyan-950"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                required
              />

              <PasswordInput
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              <p className="text-sm mb-3 cursor-pointer hover:underline">
                Forgot Your Password?
              </p>

              <button
                type="submit"
                className="bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 transition"
              >
                SIGN IN
              </button>
            </form>
          </div>

          {/* Sign Up */}
          <div className="w-1/2 p-12 flex flex-col justify-centerbg-white/20 backdrop-blur-xl border border-white/30">
            <h1 className="text-3xl font-bold mb-6 text-center">Sign Up</h1>

            {/* Social Links */}
            <div className="flex gap-3 mb-4 justify-center">
              {social.map(({ link, icon: Icon, color }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full border bg-white border-gray-200 hover:bg-gray-100 ${color} text-2xl`}
                >
                  <Icon />
                </a>
              ))}
            </div>

            <p className="text-sm text-center mb-4">
              Please Input your Account Details.
            </p>

            {/* User Details*/}
            <form className="flex flex-col" onSubmit={handleSignUp}>
              <input
                type="email"
                placeholder="Email"
                className="border-none bg-gray-200 rounded-md p-2 mb-3 focus:outline-none text-cyan-950"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Username"
                className="border-none bg-gray-200 rounded-md p-2 mb-3 focus:outline-none text-cyan-950"
                value={signUpUsername}
                onChange={(e) => setSignUpUsername(e.target.value)}
                required
              />

              <PasswordInput
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
              />

              <button
                type="submit"
                className="bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 transition"
              >
                SIGN UP
              </button>
            </form>
          </div>

          {/* SLIDING PANEL */}
          <div
            className={`absolute top-0 right-0 w-1/2 h-full bg-sky-700 text-white
                            transition-transform duration-700 ease-in-out
                            ${isSignUp ? "-translate-x-full" : "translate-x-0"}`}
          >
            <div className="h-full flex flex-col items-center justify-center text-center px-10">
              <h2 className="text-3xl font-bold mb-4">
                {isSignUp ? "Welcome Back!" : "Create your Account"}
              </h2>

              <p className="mb-6 text-sm opacity-90">
                {isSignUp
                  ? "Sign in to continue where you left off."
                  : "Create an account and start your journey with us."}
              </p>

              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="border border-white px-8 py-2 rounded-full hover:bg-white hover:text-sky-700 transition"
              >
                {isSignUp ? "SIGN IN" : "SIGN UP"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
