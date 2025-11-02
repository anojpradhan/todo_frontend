import React from "react";
import { Link } from "react-router-dom";

const Register: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-200">
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl w-[90%] sm:w-[380px] shadow-lg">
        <h1 className="text-3xl font-bold text-black text-center mb-6">
          Register
        </h1>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="p-3 rounded-xl outline-none text-gray-700"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-xl outline-none text-gray-700"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-xl outline-none text-gray-700"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-black text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-red-400 hover:underline font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
