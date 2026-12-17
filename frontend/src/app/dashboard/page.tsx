
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Footer from "../common/footer";
// import Header from "../common/header";

// interface User {
//   name: string;
//   email: string;
//   username: string;
//   mobile?: string;
// }

// export default function Dashboard() {
//   const router = useRouter();

//   const [user, setUser] = useState<User | null>(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);

//   useEffect(() => {
//     const getProfile = async () => {
//       try {
//         const token = sessionStorage.getItem("token");

//         if (!token) {
//           router.replace("/login");
//           return;
//         }

//         const API_URL = process.env.NEXT_PUBLIC_API_URL;

//         if (!API_URL) {
//           throw new Error("API URL is not configured");
//         }

//         const response = await fetch(`${API_URL}/auth/me`, {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await response.json();

//         if (response.status === 401) {
//           sessionStorage.removeItem("token");
//           sessionStorage.removeItem("user");
//           router.replace("/login");
//           return;
//         }

//         if (!response.ok) {
//           throw new Error(data.message || "Unable to fetch profile");
//         }

//         setUser(data.user);
//       } catch (error) {
//         setError(
//           error instanceof Error
//             ? error.message
//             : "Something went wrong"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     getProfile();
//   }, [router]);

//   const handleLogout = () => {
//     sessionStorage.removeItem("token");
//     sessionStorage.removeItem("user");
//     router.replace("/login");
//   };

//   const getInitials = (name: string) => {
//     return name
//       .split(" ")
//       .filter(Boolean)
//       .slice(0, 2)
//       .map((word) => word[0])
//       .join("")
//       .toUpperCase();
//   };

//   return (
//     <main className="min-h-screen bg-slate-50">

//        {/* Reusable Header */}
//       <Header
//         userName={user?.name}
//         userEmail={user?.email}
//       />

//       {/* ================= MAIN CONTENT ================= */}
//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

//         {/* Welcome Section */}
//         <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-6 text-white shadow-lg sm:p-8">

//           <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

//             <div>
//               <p className="mb-2 text-sm font-medium text-blue-100">
//                 HEALTHCARE MANAGEMENT PORTAL
//               </p>

//               <h2 className="text-2xl font-bold sm:text-3xl">
//                 Welcome back{user ? `, ${user.name}` : ""}!
//               </h2>

//               <p className="mt-2 max-w-xl text-sm text-blue-100">
//                 Manage your account and access your healthcare services
//                 from one convenient place.
//               </p>
//             </div>

//             <div className="hidden h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:flex">
//               <svg
//                 className="h-14 w-14"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.3"
//               >
//                 <path d="M12 2v20M2 12h20" />
//                 <path d="M19 5a4 4 0 0 0-7-2.5A4 4 0 0 0 5 5c0 7 7 10 7 10s7-3 7-10Z" />
//               </svg>
//             </div>

//           </div>
//         </section>

//         {/* Loading */}
//         {loading && (
//           <div className="flex items-center justify-center rounded-2xl border border-slate-100 bg-white p-12">
//             <div className="flex items-center gap-3 text-sm font-medium text-blue-600">
//               <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
//               Loading your profile...
//             </div>
//           </div>
//         )}

//         {/* Error */}
//         {!loading && error && (
//           <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
//             {error}
//             <div className="mt-3">
//               <button
//                 onClick={handleLogout}
//                 className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
//               >
//                 Back to Login
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Dashboard Content */}
//         {!loading && user && (
//           <>

//             {/* Summary Cards */}
//             <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

//               <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
//                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
//                       <path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0" />
//                     </svg>
//                   </div>

//                   <div>
//                     <p className="text-sm text-slate-500">Account Name</p>
//                     <h3 className="font-bold text-slate-800">{user.name}</h3>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
//                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
//                       <path d="M3 6h18v12H3z" />
//                       <path d="m3 7 9 6 9-6" />
//                     </svg>
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-sm text-slate-500">Email Address</p>
//                     <h3 className="truncate font-bold text-slate-800">{user.email}</h3>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:col-span-2 lg:col-span-1">
//                 <div className="flex items-center gap-4">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
//                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
//                       <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z" />
//                       <path d="M4 20a8 8 0 0 1 16 0" />
//                     </svg>
//                   </div>

//                   <div>
//                     <p className="text-sm text-slate-500">Username</p>
//                     <h3 className="font-bold text-slate-800">{user.username}</h3>
//                   </div>
//                 </div>
//               </div>

//             </section>

//             {/* Profile Details */}
//             <section
//               id="profile"
//               className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
//             >

//               <div className="mb-6 flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">

//                 <div>
//                   <h3 className="text-xl font-bold text-slate-800">
//                     My Profile
//                   </h3>
//                   <p className="mt-1 text-sm text-slate-500">
//                     Your registered account information
//                   </p>
//                 </div>

//                 <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
//                   Account Active
//                 </span>

//               </div>

//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                     Full Name
//                   </p>
//                   <p className="mt-2 text-sm font-semibold text-slate-800">
//                     {user.name}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                     Email Address
//                   </p>
//                   <p className="mt-2 break-all text-sm font-semibold text-slate-800">
//                     {user.email}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                     Username
//                   </p>
//                   <p className="mt-2 text-sm font-semibold text-slate-800">
//                     {user.username}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                     Mobile Number
//                   </p>
//                   <p className="mt-2 text-sm font-semibold text-slate-800">
//                     {user.mobile || "Not available"}
//                   </p>
//                 </div>

//               </div>
//             </section>

//             {/* Other Sections */}
//             <section id="services" className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Healthcare Services
//               </h3>
//               <p className="mt-2 text-sm text-slate-500">
//                 Your healthcare services and account features will appear here.
//               </p>
//             </section>

//             <section id="about" className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//               <h3 className="text-xl font-bold text-slate-800">
//                 About Global Health Care
//               </h3>
//               <p className="mt-2 text-sm leading-6 text-slate-500">
//                 Global Health Care provides a convenient portal to manage
//                 your account and access healthcare-related services.
//               </p>
//             </section>

//           </>
//         )}

//       </div>

//         <Footer></Footer>

//     </main>
//   );
// }


import { Suspense } from "react";
import Footer from "@/common/footer";
import Header from "@/common/header";
import PatientDashboard from "@/components/patient/PatientDashboard";

export default function DashboardPage() {
  return (
    <>
      <Header />
      <PatientDashboard />
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}