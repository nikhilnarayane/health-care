"use client";

import { useEffect, useState } from "react";

interface Patient {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  isApproved: boolean;
  isRejected: boolean;
}

type ApprovalAction = "approve" | "reject";
type SortField = "name" | "status";
type SortDirection = "asc" | "desc";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const STATUS_ORDER = { Pending: 0, Approved: 1, Rejected: 2 };

function getStatus(patient: Patient) {
  if (patient.isRejected) return "Rejected";
  if (patient.isApproved) return "Approved";
  return "Pending";
}

export default function AdminPatientApproval() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        if (!API_URL) {
          throw new Error("API URL is not configured");
        }

        const token = sessionStorage.getItem("token");
        if (!token) {
          throw new Error("Please log in as an admin");
        }

        const response = await fetch(`${API_URL}/admin/patients`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch patients");
        }

        setPatients(data.patients || []);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Unable to fetch patients"
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchPatients();
  }, []);

  const updatePatient = async (id: string, action: ApprovalAction) => {
    try {
      if (!API_URL) {
        throw new Error("API URL is not configured");
      }

      const token = sessionStorage.getItem("token");
      if (!token) {
        throw new Error("Please log in as an admin");
      }

      setUpdatingId(id);
      setMessage("");

      const response = await fetch(
        `${API_URL}/admin/patients/${id}/${action}`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Unable to ${action} patient`);
      }

      setPatients((current) =>
        current.map((patient) =>
          patient._id === id ? data.patient : patient
        )
      );
      setMessage(data.message || `Patient ${action}d successfully`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Action failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const visiblePatients = [...patients]
    .filter((patient) => {
      const query = search.trim().toLowerCase();
      return (
        patient.name.toLowerCase().includes(query) ||
        patient.mobile.includes(query)
      );
    })
    .sort((left, right) => {
      const comparison =
        sortField === "name"
          ? left.name.localeCompare(right.name)
          : STATUS_ORDER[getStatus(left)] - STATUS_ORDER[getStatus(right)];

      return sortDirection === "asc" ? comparison : -comparison;
    });

  const changeSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((direction) => direction === "asc" ? "desc" : "asc");
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  };

  const sortIndicator = (field: SortField) =>
    sortField === field ? (sortDirection === "asc" ? " ↑" : " ↓") : "";

  if (loading) return <p>Loading patients...</p>;

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">Patient / User Accounts</h2>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          Total: {patients.length}
        </span>
      </div>

      {message && (
        <p role="status" className="mb-4 rounded bg-blue-50 p-3 text-sm">
          {message}
        </p>
      )}

      <label className="mb-4 block">
        <span className="sr-only">Search patients by name or mobile number</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or mobile number"
          className="w-full rounded-lg border border-gray-300 px-4 py-2 sm:max-w-sm"
        />
      </label>

      {visiblePatients.length === 0 ? (
        <p className="py-8 text-center text-gray-500">
          {patients.length === 0
            ? "No patient accounts found."
            : "No patients match your search."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">
                  <button type="button" onClick={() => changeSort("name")}>
                    Patient Name{sortIndicator("name")}
                  </button>
                </th>
                <th className="p-3">Email</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">
                  <button type="button" onClick={() => changeSort("status")}>
                    Status{sortIndicator("status")}
                  </button>
                </th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {visiblePatients.map((patient) => {
                const status = getStatus(patient);

                return (
                  <tr key={patient._id} className="border-b">
                    <td className="p-3 font-medium">{patient.name}</td>
                    <td className="p-3">{patient.email}</td>
                    <td className="p-3">{patient.mobile || "-"}</td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : status === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => updatePatient(patient._id, "approve")}
                          disabled={status === "Approved" || updatingId === patient._id}
                          className="rounded bg-green-600 px-3 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => updatePatient(patient._id, "reject")}
                          disabled={status === "Rejected" || updatingId === patient._id}
                          className="rounded bg-red-600 px-3 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
