
"use client";

import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

type Patient = {
  _id: string;
  name: string;
  email: string;
  username?: string;
  mobile?: string;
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

export default function DoctorDashboard() {
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selected, setSelected] = useState<Patient | null>(null);
  const [history, setHistory] = useState<History[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    diagnosis: "",
    symptoms: "",
    treatment: "",
    notes: "",
  });

  const token =
    typeof window !== "undefined"
      ? sessionStorage.getItem("token")
      : null;

  async function searchPatients(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setSelected(null);
    setHistory([]);

    try {
      const response = await fetch(
        `${API}/patient-history/search?search=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed");
      }

      setPatients(data.patients || []);

      if (!data.patients?.length) {
        setMessage("No patients found.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Search failed"
      );
    } finally {
      setLoading(false);
    }
  }

  async function selectPatient(patient: Patient) {
    setSelected(patient);
    setHistory([]);
    setMessage("Loading patient history...");

    try {
      const response = await fetch(
        `${API}/patient-history/${patient._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load history");
      }

      setHistory(data.history || []);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to load history"
      );
    }
  }

  async function addHistory(e: React.FormEvent) {
    e.preventDefault();

    if (!selected) return;

    try {
      const response = await fetch(
        `${API}/patient-history/${selected._id}`,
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

      await selectPatient(selected);
      setMessage("Patient history added successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to save history"
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">

        <h1 className="mb-5 text-2xl font-bold text-slate-800">
          Doctor Dashboard
        </h1>

        {/* SEARCH PATIENT */}
        <section className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">
            Search Patient
          </h2>

          <form
            onSubmit={searchPatients}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by patient name, email or ID"
              className="flex-1 rounded-lg border p-3"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white disabled:opacity-50"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {patients.length > 0 && (
            <div className="mt-4 space-y-2">
              {patients.map((patient) => (
                <button
                  type="button"
                  key={patient._id}
                  onClick={() => selectPatient(patient)}
                  className={`flex w-full flex-col justify-between gap-2 rounded-lg border p-3 text-left sm:flex-row sm:items-center ${
                    selected?._id === patient._id
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span>
                    <span className="block font-semibold text-slate-800">
                      {patient.name}
                    </span>
                    <span className="block text-sm text-slate-500">
                      ID: {patient._id}
                    </span>
                  </span>

                  <span className="text-sm font-medium text-blue-600">
                    View Patient →
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {message && (
          <p className="mb-4 text-sm text-blue-700">{message}</p>
        )}

        {/* Patient history is primary; patient profile and note entry are secondary. */}
        {selected && (
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <aside className="rounded-xl border bg-white p-3 shadow-sm lg:col-span-3">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-xs font-semibold text-slate-700">
                    Patient Profile
                  </h2>
                  <p className="truncate text-[11px] text-slate-500">
                    {selected.name}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <ProfileField label="Patient ID" value={selected._id} />
                <ProfileField label="Email" value={selected.email} />
                <ProfileField label="Username" value={selected.username} />
                <ProfileField label="Mobile" value={selected.mobile} />
              </div>
            </aside>

            <div className="space-y-4 lg:col-span-9">
              <section className="rounded-xl border bg-white p-5 shadow-md">
                <h2 className="mb-5 text-2xl font-bold text-slate-800">
                  Patient History
                </h2>
                <div className="space-y-4">
                  {history.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 p-5 text-center text-slate-500">
                      No medical history available.
                    </p>
                  ) : (
                    history.map((item) => (
                      <article
                        key={item._id}
                        className="rounded-lg border border-slate-200 p-5"
                      >
                        <div className="flex flex-wrap justify-between gap-2">
                          <h3 className="font-semibold">{item.diagnosis}</h3>
                          <span className="text-sm text-slate-500">
                            {new Date(item.visitDate).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-blue-700">
                          Added by: Dr. {item.doctor?.name || "Unknown"}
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
                    ))
                  )}
                </div>
              </section>

              <form
                onSubmit={addHistory}
                className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <h2 className="text-xs font-semibold text-slate-600">
                  Add Patient Note
                </h2>
                <input
                  required
                  placeholder="Diagnosis"
                  value={form.diagnosis}
                  onChange={(e) =>
                    setForm({ ...form, diagnosis: e.target.value })
                  }
                  className="w-full rounded-md border bg-white px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <textarea
                    placeholder="Symptoms"
                    value={form.symptoms}
                    onChange={(e) =>
                      setForm({ ...form, symptoms: e.target.value })
                    }
                    className="w-full rounded-md border bg-white px-3 py-2 text-xs"
                    rows={2}
                  />
                  <textarea
                    placeholder="Treatment"
                    value={form.treatment}
                    onChange={(e) =>
                      setForm({ ...form, treatment: e.target.value })
                    }
                    className="w-full rounded-md border bg-white px-3 py-2 text-xs"
                    rows={2}
                  />
                  <textarea
                    placeholder="Additional notes"
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full rounded-md border bg-white px-3 py-2 text-xs"
                    rows={2}
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-slate-600 px-3 py-2 text-xs font-medium text-white hover:bg-slate-700"
                >
                  Add Note
                </button>
              </form>
            </div>
          </div>
        )}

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
      <p className="mt-0.5 break-all text-[11px] font-medium text-slate-600">
        {value || "Not available"}
      </p>
    </div>
  );
}
