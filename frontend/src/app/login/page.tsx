
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
   const [currentYear, setCurrentYear] = useState<number | null>(null);

  // const handleLogin = async (
  //   e: React.FormEvent<HTMLFormElement>
  // ) => {
  //   e.preventDefault();
  //   setMessage("");
  //   setLoading(true);

  //   try {
  //     const API_URL = process.env.NEXT_PUBLIC_API_URL;

  //     if (!API_URL) {
  //       throw new Error("API URL is not configured");
  //     }

  //     const response = await fetch(`${API_URL}/auth/login`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         loginId: loginId.trim(),
  //         password,
  //       }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.message || "Login failed");
  //     }

  //     if (!data.token || !data.user) {
  //       throw new Error("Invalid login response from server");
  //     }

  //     sessionStorage.setItem("token", data.token);
  //     sessionStorage.setItem("user", JSON.stringify(data.user));

  //     router.push("/dashboard");
  //   } catch (error) {
  //     setMessage(
  //       error instanceof Error
  //         ? error.message
  //         : "Unable to connect to server"
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };
   
  const handleLogin = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setMessage("");
  setLoading(true);

  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!API_URL) {
      throw new Error("API URL is not configured");
    }

    const API_BASE_URL = API_URL.replace(/\/+$/, "");
    const API_ROOT = /\/api$/i.test(API_BASE_URL)
      ? API_BASE_URL
      : `${API_BASE_URL}/api`;

    const response = await fetch(`${API_ROOT}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        loginId: loginId.trim(),
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    if (!data.token || !data.user) {
      throw new Error("Invalid login response from server");
    }

    let destination: string;
    if (data.user.role === "admin") {
      destination = "/admin/dashboard";
    } else if (data.user.role === "doctor" || data.user.role === "patient") {
      destination = "/dashboard";
    } else {
      throw new Error("Invalid user role");
    }

    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("user", JSON.stringify(data.user));
    router.replace(destination);

  } catch (error) {
    setMessage(
      error instanceof Error
        ? error.message
        : "Unable to connect to server"
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">

      {/* Header */}
      <header className="border-b border-blue-100 bg-white/90 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center px-5 py-4 sm:px-8">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-7 w-7"
              >
                <path d="M12 2v20M2 12h20" />
                <path d="M19 5a4 4 0 0 0-7-2.5A4 4 0 0 0 5 5c0 7 7 10 7 10s7-3 7-10Z" />
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-blue-900 sm:text-2xl">
                Global <span className="text-blue-600">Health Care</span>
              </h1>
              <p className="text-xs font-medium tracking-widest text-slate-500">
                YOUR HEALTH, OUR PRIORITY
              </p>
            </div>
          </div>

          <div className="ml-auto hidden text-sm font-medium text-slate-500 sm:block">
            Healthcare Management Portal
          </div>
        </div>
      </header>

      {/* Login Section */}
      <section className="flex min-h-[calc(100vh-81px)] items-center justify-center px-4 py-12">

        <div className="w-full max-w-md">

          {/* Welcome Text */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.7"
                stroke="currentColor"
                className="h-9 w-9"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.7 0-5.25-.6-7.5-1.65Z"
                />
              </svg>
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to access your healthcare account
            </p>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-blue-100/60 sm:p-9">

            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email / Username */}
              <div>
                <label
                  htmlFor="loginId"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email or Username
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.7"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0"
                      />
                    </svg>
                  </span>

                  <input
                    id="loginId"
                    type="text"
                    placeholder="Enter email or username"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.7"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 0h10.5c.83 0 1.5.67 1.5 1.5v7.5c0 .83-.67 1.5-1.5 1.5H6.75c-.83 0-1.5-.67-1.5-1.5V12c0-.83.67-1.5 1.5-1.5Z"
                      />
                    </svg>
                  </span>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 transition hover:text-blue-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.7"
                        stroke="currentColor"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 5 8.5 7a9.4 9.4 0 0 1-2.3 3.3M6.2 6.2C3.9 7.7 2.5 10.2 2.5 12c0 2 4 7 9.5 7 1.1 0 2.1-.2 3-.6"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.7"
                        stroke="currentColor"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
                        />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {message && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {message}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z"
                      />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-7 border-t border-slate-100 pt-6 text-center">
              <p className="text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-blue-600 transition hover:text-blue-800"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-7 text-center text-xs text-slate-400">
            © {currentYear} Global Health Care. All rights reserved.
          </p>

          <p className="mt-2 text-center text-xs text-slate-400">
            Secure Healthcare Management Portal
          </p>
        </div>
      </section>
    </main>
  );
}
