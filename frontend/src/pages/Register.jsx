import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    password: "",
  });

  const submit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/register",
        form
      );
      localStorage.setItem("user", JSON.stringify(res.data));

      setTimeout(() => {
        navigate = "/dashboard";
      }, 1000);

      toast.success("Signup successfull");
    } catch (err) {
      toast.error(err.response?.data?.msg || "registion failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-500 to-cyan-700">
      <div className="w-[360px] bg-[#1f2937] rounded-2xl shadow-2xl p-8">
        <div className="flex justify-center mb-6">
          <div className="bg-teal-400 text-white px-6 py-2 rounded-lg text-lg font-semibold shadow-lg">
            SIGN UP
          </div>
        </div>

        {/*  */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-gray-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z" />
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="date"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {/* Button */}
        <button
          onClick={submit}
          className="w-full mt-6 py-3 bg-teal-400 hover:bg-teal-500 text-white font-semibold rounded-lg transition-all shadow-lg"
        >
          REGISTER
        </button>

        <p className="text-center text-gray-400 text-sm mt-4">
          Already have an account?{" "}
          <Link to={"/"}>
            <p className="text-teal-400 hover:underline">Login</p>
          </Link>
        </p>
      </div>
    </div>
  );
}
