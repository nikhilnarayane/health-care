import { connection } from "next/server";

export default async function Footer() {
  await connection();
  const currentYear = new Date().getFullYear();
  return (
    <div>
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 lg:px-8">

          <p className="text-sm font-semibold text-blue-900">
            Global <span className="text-blue-600">Health Care</span>
          </p>

          <p className="text-xs text-slate-400">
            © {currentYear} Global Health Care. All rights reserved.
          </p>

        </div>
      </footer>
    </div>
  );
}
