
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminDoctorApproval from "@/components/admin/AdminDoctorApproval";
import AdminPatientApproval from "@/components/admin/AdminPatientApproval";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("doctors");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Add User
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-white px-4 py-2 font-semibold text-red-600 shadow-sm hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          onClick={() => setActiveTab("doctors")}
          className={`rounded-lg px-5 py-3 ${
            activeTab === "doctors"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          Doctor Approval
        </button>

        <button
          onClick={() => setActiveTab("patients")}
          className={`rounded-lg px-5 py-3 ${
            activeTab === "patients"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          Patient / User Approval
        </button>
      </div>

      {activeTab === "doctors" && <AdminDoctorApproval />}

      {activeTab === "patients" && <AdminPatientApproval />}
    </div>
  );
}
