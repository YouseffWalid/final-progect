import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 800);
  }

  function handleForgotPassword(e) {
    e.preventDefault();

    if (!resetEmail) {
      setResetMessage("Please enter your email address.");
      return;
    }

    setResetMessage(
      "Password reset instructions have been sent to your email."
    );
  }

  function closeForgot() {
    setShowForgot(false);
    setResetEmail("");
    setResetMessage("");
  }

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2000&q=85')",
          animationDuration: "8s",
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-950/65"></div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900/20 to-blue-600/30"></div>

      {/* Animated circles */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>

      <div
        className="absolute bottom-10 right-10 w-56 h-56 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-bounce"
        style={{ animationDuration: "5s" }}
      ></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 border border-white/40">

          {/* Logo */}
          <div className="text-center mb-8">

            <div className="relative mx-auto w-20 h-20">

              <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-xl opacity-40 animate-pulse"></div>

              <div className="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl flex items-center justify-center text-4xl font-bold shadow-xl shadow-blue-300/40 hover:scale-105 transition duration-300">
                S
              </div>

            </div>

            <h1 className="text-3xl font-bold text-slate-800 mt-5">
              SmartERP
            </h1>

            <p className="text-slate-500 mt-2 text-sm">
              Business Management System
            </p>

            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-8 h-1 bg-blue-600 rounded-full"></div>
              <div className="w-2 h-1 bg-blue-300 rounded-full"></div>
              <div className="w-2 h-1 bg-blue-200 rounded-full"></div>
            </div>

          </div>

          {/* Welcome */}
          <div className="mb-6">

            <h2 className="text-xl font-bold text-slate-800">
              Welcome Back 👋
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Sign in to access your dashboard
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  @
                </span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

              </div>

            </div>

            {/* Password */}
            <div className="mb-6">

              <div className="flex items-center justify-between mb-2">

                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                {/* Forgot Password */}
                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
                >
                  Forgot Password?
                </button>

              </div>

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-20 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Remember */}
            <div className="flex items-center gap-2 mb-6">

              <input
                type="checkbox"
                className="w-4 h-4 accent-blue-600"
              />

              <span className="text-sm text-slate-500">
                Remember me
              </span>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white py-3.5 rounded-xl font-semibold transition duration-300 shadow-lg ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-300/50 hover:-translate-y-0.5"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">

                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>

                  Signing in...

                </span>
              ) : (
                "Login"
              )}
            </button>

          </form>

          {/* Footer */}
          <div className="text-center mt-8">

            <p className="text-xs text-slate-400">
              Secure access to your business management system
            </p>

            <p className="text-xs text-slate-400 mt-2">
              SmartERP © 2026
            </p>

          </div>

        </div>

      </div>


      {/* =========================
          FORGOT PASSWORD MODAL
      ========================= */}

      {showForgot && (

        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center px-4">

          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-[fadeIn_.3s_ease-out]">

            {/* Icon */}

            <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-5">
              🔑
            </div>

            {/* Title */}

            <div className="text-center mb-6">

              <h2 className="text-2xl font-bold text-slate-800">
                Forgot Password?
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Enter your email and we'll send you instructions
                to reset your password.
              </p>

            </div>


            {/* Form */}

            <form onSubmit={handleForgotPassword}>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={resetEmail}
                onChange={(e) => {
                  setResetEmail(e.target.value);
                  setResetMessage("");
                }}
                placeholder="Enter your email"
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />

              {/* Message */}

              {resetMessage && (

                <div
                  className={`mt-4 p-3 rounded-xl text-sm ${
                    resetMessage.includes("sent")
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {resetMessage}
                </div>

              )}

              {/* Buttons */}

              <div className="flex gap-3 mt-6">

                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                  Send Reset Link
                </button>

                <button
                  type="button"
                  onClick={closeForgot}
                  className="px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Login;