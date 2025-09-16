import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";
import { toast } from "sonner";

function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/login`,
        credentials
      );
      sessionStorage.setItem("token", response.data.token);
      navigate("/");
      toast.success(`Welcome back, ${response.data.user.name}! 😁`);
    } catch (err) {
      toast.error("Invalid email or password 😒");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] px-4">
      <div className="w-full max-w-md bg-[#222222] bg-opacity-90 backdrop-blur-md rounded-2xl shadow-2xl border border-[#2c2c2e] p-8 transition-all duration-300 hover:shadow-cyan-500/20">
        <h2 className="text-3xl font-bold text-center text-white mb-8 tracking-wide">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="yashu@email.com"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              required
              className="w-full px-4 py-3 bg-[#2b2b2d] text-white border border-[#3b3b3d] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-gray-400 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="☠️☠️☠️☠️"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              required
              className="w-full px-4 py-3 bg-[#2b2b2d] text-white border border-[#3b3b3d] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/30 hover:scale-[1.02]"
          >
            {isLoading ? (
              <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
