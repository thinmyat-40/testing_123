import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        toast.success("Login successful!");
        setTimeout(() => navigate("/newsfeed"), 1200);
      } else {
        toast.error(data.message || "Login failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <Toaster />

      <div className="flex flex-col items-center">
        <div className="w-14 h-14 border-2 border-black rounded-xl flex items-center justify-center mb-5">
          <div className="w-6 h-6 border-2 border-black rounded-full"></div>
        </div>

        <h1 className="text-3xl font-semibold text-gray-800">Obsidian</h1>
        <p className="text-gray-500 mb-8">Where ideas become reality</p>

        <form className="bg-white p-8 shadow-lg rounded-2xl w-96">
          <h2 className="text-xl font-semibold text-center mb-6">
            Welcome Back
          </h2>

          <label className="text-sm text-gray-100">Email Address</label>
          <input
            type="email"
            value={email}
            placeholder="your@email.com"
            autoComplete="off"
            className={`w-full border border-gray-300 p-3 rounded-lg mb-4 focus:ring focus:ring-gray-700 outline-none 
              ${email ? "bg-gray-400" : "bg-gray-100"}`}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="text-sm text-gray-100">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            className="w-full border border-gray-300 p-3 rounded-lg mb-6 focus:ring focus:ring-gray-700 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-black text-white p-3 rounded-lg font-medium hover:bg-gray-800 transition"
          >
            Sign In
          </button>

          <p className="text-center text-sm text-gray-500 mt-4 cursor-pointer hover:text-gray-700">
            Forgot password?
          </p>
        </form>
      </div>
    </div>
  );
}
