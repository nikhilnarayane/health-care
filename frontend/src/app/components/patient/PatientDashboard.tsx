
"use client";

import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

type User = {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  username?: string;
  mobile?: string;
  role: "patient" | "doctor";
};

type History = {
  _id: string;
  diagnosis: string;
  symptoms?: string;
  treatment?: string;
  notes?: string;
  visitDate: string;
  doctor?: { name: string };
};

export default function PatientDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [history, setHistory] = useState<History[]>([]);
  const [form, setForm] = useState({
    diagnosis: "",
    symptoms: "",
    treatment: "",
    notes: "",
  });
  const [message, setMessage] = useState("");

  const token =
    typeof window !== "undefined"
      ? sessionStorage.getItem("token")
      : null;

  async function loadProfile() {
    const response = await fetch(`${API}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load profile");
    }

    setUser(data.user);
    return data.user as User;
  }

  async function loadHistory(patientId?: string) {
    const endpoint =
      patientId
        ? `${API}/patient-history/${patientId}`
        : `${API}/patient-history/my-history`;

    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load history");
    }

    setHistory(data.history || []);
  }

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }

    async function initialize() {
      try {
        const profile = await loadProfile();

        if (profile.role === "doctor") {
          const response = await fetch(
            `${API}/patient-history/patients`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Unable to load patients");
          }

          setPatients(data.patients || []);
        } else {
          await loadHistory();
        }
      } catch (error) {
        sessionStorage.clear();
        window.location.href = "/login";
      }
    }

    initialize();
  }, []);

  async function handlePatientChange(patientId: string) {
    setSelectedPatient(patientId);
    setHistory([]);
    setMessage("");

    if (patientId) {
      try {
        await loadHistory(patientId);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Unable to load history"
        );
      }
    }
  }

  async function handleAddHistory(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    if (!selectedPatient) {
      setMessage("Please select a patient.");
      return;
    }

    try {
      const response = await fetch(
        `${API}/patient-history/${selectedPatient}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save history");
      }

      setForm({
        diagnosis: "",
        symptoms: "",
        treatment: "",
        notes: "",
      });

      await loadHistory(selectedPatient);
      setMessage("Patient history added successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to save history"
      );
    }
  }

  if (!user) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">
          Patient Dashboard
        </h1>

        <div
          className={`space-y-4 ${
            history.length > 3
              ? "max-h-[32rem] overflow-y-auto pr-2"
              : ""
          }`}
          role="region"
          aria-label="Patient history records"
          tabIndex={history.length > 3 ? 0 : undefined}
        >
          <aside className="rounded-lg border bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xs font-semibold text-slate-600">
                Patient Profile
              </h2>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-5">
              <ProfileField label="Full Name" value={user.name} />
              <ProfileField label="Email" value={user.email} />
              <ProfileField label="Username" value={user.username} />
              <ProfileField label="Mobile" value={user.mobile} />
              <ProfileField label="Role" value={user.role} />
            </div>
          </aside>
          <div
              className={`grid grid-cols-1 items-start gap-4 ${
                user?.role === "doctor" ? "lg:grid-cols-10" : "lg:grid-cols-1"
              }`}
            >

            {/* Patient history uses 70%; the right 30% remains available. */}
            <section className="space-y-5 lg:col-span-7">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    Patient History
                  </h2>
                  <p className="text-xs text-slate-500">
                    Medical visits and consultation records
                  </p>
                </div>
                {user.role === "doctor" && (
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                    Doctor Access
                  </span>
                )}
              </div>
              
              {user.role !== "doctor" && (
                <section className="space-y-5 lg:col-span-3">
                  {history.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 p-5 text-center text-slate-500">
                      No patient history available.
                    </p>
                      ) : (
                    <div className="space-y-4">
                      {history.map((item) => (
                        <article
                          key={item._id}
                          className="rounded-lg border border-slate-200 p-4"
                        >
                          <div className="mb-3 flex flex-wrap justify-between gap-2">
                            <h3 className="font-semibold text-slate-800">
                              {item.diagnosis}
                            </h3>
                            <span className="text-sm text-slate-500">
                              {new Date(item.visitDate).toLocaleDateString()}
                            </span>
                          </div>

                          <p className="text-sm text-slate-600">
                            <strong>Doctor:</strong>{" "}
                            {item.doctor?.name || "Doctor"}
                          </p>

                          {item.symptoms && (
                            <p className="mt-2 text-sm">
                              <strong>Symptoms:</strong> {item.symptoms}
                            </p>
                          )}

                          {item.treatment && (
                            <p className="mt-2 text-sm">
                              <strong>Treatment:</strong> {item.treatment}
                            </p>
                          )}

                          {item.notes && (
                            <p className="mt-2 text-sm">
                              <strong>Notes:</strong> {item.notes}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {user.role === "doctor" && (
                <select
                  value={selectedPatient}
                  onChange={(e) => handlePatientChange(e.target.value)}
                  className="mb-5 w-full rounded-lg border p-3"
                >
                  <option value="">Select Patient</option>
                  {patients.map((patient) => (
                    <option
                      key={patient._id}
                      value={patient._id}
                    >
                      {patient.name} - {patient.email}
                    </option>
                  ))}
                </select>
              )}

              {user.role === "doctor" && selectedPatient && (
                <form
                  onSubmit={handleAddHistory}
                  className="mb-6 space-y-3 rounded-lg bg-blue-50 p-4"
                >
                  <h3 className="font-semibold text-slate-800">
                    Add Medical History
                  </h3>

                  <input
                    required
                    placeholder="Diagnosis"
                    value={form.diagnosis}
                    onChange={(e) =>
                      setForm({ ...form, diagnosis: e.target.value })
                    }
                    className="w-full rounded-lg border bg-white p-3"
                  />

                  <textarea
                    placeholder="Symptoms"
                    value={form.symptoms}
                    onChange={(e) =>
                      setForm({ ...form, symptoms: e.target.value })
                    }
                    className="w-full rounded-lg border bg-white p-3"
                  />

                  <textarea
                    placeholder="Treatment"
                    value={form.treatment}
                    onChange={(e) =>
                      setForm({ ...form, treatment: e.target.value })
                    }
                    className="w-full rounded-lg border bg-white p-3"
                  />

                  <textarea
                    placeholder="Additional Notes"
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full rounded-lg border bg-white p-3"
                  />

                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
                  >
                    Add History
                  </button>
                </form>
              )}

              {message && (
                <p className="mb-4 text-sm text-blue-700">
                  {message}
                </p>
              )}
            </div>
            </section>
          {user.role === "doctor" && (
            <section className="space-y-5 lg:col-span-3">
              {history.length === 0 ? (
                <p className="rounded-lg bg-slate-50 p-5 text-center text-slate-500">
                  No patient history available.
                </p>
                  ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <article
                      key={item._id}
                      className="rounded-lg border border-slate-200 p-4"
                    >
                      <div className="mb-3 flex flex-wrap justify-between gap-2">
                        <h3 className="font-semibold text-slate-800">
                          {item.diagnosis}
                        </h3>
                        <span className="text-sm text-slate-500">
                          {new Date(item.visitDate).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600">
                        <strong>Doctor:</strong>{" "}
                        {item.doctor?.name || "Doctor"}
                      </p>

                      {item.symptoms && (
                        <p className="mt-2 text-sm">
                          <strong>Symptoms:</strong> {item.symptoms}
                        </p>
                      )}

                      {item.treatment && (
                        <p className="mt-2 text-sm">
                          <strong>Treatment:</strong> {item.treatment}
                        </p>
                      )}

                      {item.notes && (
                        <p className="mt-2 text-sm">
                          <strong>Notes:</strong> {item.notes}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />
          </div>

        </div>
      </div>
    </main>
  );
}

function ProfileField({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  return (
    <div className="min-w-0 border-b border-slate-100 pb-1">
      <p className="text-[9px] font-medium uppercase text-slate-400">
        {label}
      </p>
      <p className="mt-0.5 break-words text-[11px] font-medium text-slate-600">
        {value || "Not available"}
      </p>
    </div>
  );
}
