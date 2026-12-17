
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<"patient" | "doctor">("patient");

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    specialization: "",
    licenseNumber: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setMessage("");

    if (form.mobile.length !== 10 || !/^\d{10}$/.test(form.mobile)) {
      setMessage("Enter a valid 10-digit mobile number");
      return;
    }

    if (form.password.length < 8) {
      setMessage("Password must be at least 8 characters");
      return;
    }

    if (
      role === "doctor" &&
      (!form.specialization || !form.licenseNumber.trim())
    ) {
      setMessage("Please enter specialization and medical registration number");
      return;
    }

    try {
      setLoading(true);

      const endpoint =
        role === "doctor"
          ? "doctors/register"
          : "auth/register";

      const payload =
        role === "doctor"
          ? { ...form, role: "doctor" }
          : {
              name: form.name,
              email: form.email,
              mobile: form.mobile,
              username: form.username,
              password: form.password,
            };

      const response = await fetch(
        apiUrl(endpoint),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      if (role === "doctor") {
        setMessage(
          data.message ||
          "Doctor registration submitted. Awaiting admin approval."
        );

        return;
      }

      setMessage("Registration successful! Redirecting to login...");

      setTimeout(() => {
        router.push("/login");
      }, 1200);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">

      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">

        {/* LOGO */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-3xl text-white">
            ✚
          </div>

          <h1 className="text-2xl font-bold text-slate-800">
            Global Health Care
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Your Health, Our Priority
          </p>
        </div>

        <h2 className="mb-5 text-center text-xl font-semibold text-slate-800">
          Create Your Account
        </h2>

        {/* ROLE SELECTION */}
        <div className="mb-6 grid grid-cols-2 gap-3">

          <button
            type="button"
            onClick={() => {
              setRole("patient");
              setMessage("");
            }}
            className={`rounded-lg border p-4 text-center ${
              role === "patient"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 text-slate-600"
            }`}
          >
            <div className="mb-1 text-2xl">👤</div>
            <span className="font-semibold">Patient</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole("doctor");
              setMessage("");
            }}
            className={`rounded-lg border p-4 text-center ${
              role === "doctor"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 text-slate-600"
            }`}
          >
            <div className="mb-1 text-2xl">🩺</div>
            <span className="font-semibold">Doctor</span>
          </button>

        </div>

        {/* REGISTRATION FORM */}
        <form onSubmit={handleRegister} className="space-y-4">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder={
              role === "doctor"
                ? "Doctor Full Name"
                : "Patient Full Name"
            }
            required
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <input
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="Mobile Number"
            maxLength={10}
            inputMode="numeric"
            required
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            required
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          {/* DOCTOR FIELDS */}
          {role === "doctor" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Specialization
                </label>

                <select
                  name="specialization"
                  value={form.specialization}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border bg-white p-3"
                >
                  <option value="">Select Specialization</option>
                  <option value="General Physician">
                    General Physician
                  </option>
                  <option value="Cardiologist">
                    Cardiologist
                  </option>
                  <option value="Dermatologist">
                    Dermatologist
                  </option>
                  <option value="Pediatrician">
                    Pediatrician
                  </option>
                  <option value="Orthopedic">
                    Orthopedic
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <input
                name="licenseNumber"
                value={form.licenseNumber}
                onChange={handleChange}
                placeholder="Medical Registration Number"
                required
                className="w-full rounded-lg border p-3"
              />
            </>
          )}

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password (minimum 8 characters)"
            minLength={8}
            required
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          {message && (
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : role === "doctor"
                ? "Register as Doctor"
                : "Register as Patient"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}
