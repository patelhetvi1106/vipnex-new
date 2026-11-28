
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { redirect } from "next/navigation";
import AdminManager from "./AdminManager";

export const instant = false;

async function verifyAdmin() {
  const token = (await cookies()).get("vipnex_admin_session")?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!token || !secret) return false;

  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key);

    return payload.role === "ADMIN";
  } catch {
    return false;
  }
}

export default async function AdminPage() {
  const isAdmin = await verifyAdmin();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#06142D] p-8 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-[#D4AF37]">
              VIPNEX Admin Panel
            </h1>
            <p className="mt-3 text-gray-300">
              Manage your VIP mobile number collection.
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            Admin
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 text-[#06142D]">
            <h2 className="text-lg font-semibold">Total Numbers</h2>
            <p className="mt-3 text-3xl font-bold">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-[#06142D]">
            <h2 className="text-lg font-semibold">Available</h2>
            <p className="mt-3 text-3xl font-bold">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 text-[#06142D]">
            <h2 className="text-lg font-semibold">Sold</h2>
            <p className="mt-3 text-3xl font-bold">0</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-white/20 p-6">
          <h2 className="text-xl font-semibold text-[#D4AF37]">
            Welcome to VIPNEX
          </h2>
          <p className="mt-2 text-gray-300">
            Your admin dashboard is ready for number management.
          </p>
        </div>
        <AdminManager />
      </div>
    </main>
  );
}
