
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminRegister() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      if (!API_URL) {
        throw new Error("API URL is not configured");
      }

      const res = await fetch(`${API_URL}/admin/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage("Admin registered successfully!");

      setTimeout(() => router.push("/login"), 1000);

    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-2">
          Admin Registration
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Create your administrator account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {[
            ["name", "Full Name", "text"],
            ["email", "Email", "email"],
            ["mobile", "Mobile Number", "tel"],
            ["username", "Username", "text"],
            ["password", "Password", "password"],
          ].map(([name, label, type]) => (
            <div key={name}>
              <label className="block mb-1 text-sm font-medium">
                {label}
              </label>

              <input
                name={name}
                type={type}
                value={form[name as keyof typeof form]}
                onChange={handleChange}
                required
                minLength={name === "password" ? 8 : undefined}
                className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
                placeholder={`Enter ${label}`}
              />
            </div>
          ))}

          {message && (
            <p className="text-center text-sm text-red-600">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register Admin"}
          </button>

        </form>

        <p className="text-center mt-5 text-sm">
          Already registered?{" "}
          <Link href="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
