"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuthContext } from "@/context/AuthContext";
import { getUserProfile } from "@/services/UserService";

export default function SettingsPage() {
  const router = useRouter();
  const { user, accessToken, logoutUser } = useAuthContext();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !accessToken) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const response = await getUserProfile();
        setProfile(response);
      } catch (error) {
        const message = error?.message || "Unable to load profile";
        toast.error(message);
        if (error?.status === 401 || error?.status === 403) {
          router.replace("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [accessToken, router, user]);

  const handleLogout = async () => {
    await logoutUser();
    router.push("/login");
  };

  if (loading) {
    return <div className="mx-auto max-w-4xl p-6 text-gray-600">Loading settings...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl mt-30 space-y-6 p-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Settings</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Account settings</h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-indigo-600 text-xl font-bold text-white">
            {(profile?.username || user?.username || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{profile?.username || user?.username || "User"}</h2>
            <p className="text-sm text-slate-500">{profile?.email || user?.email || "No email available"}</p>
          </div>
        </div>

        <div className="mt-6 space-y-3 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">User ID</span>
            <span className="text-sm font-medium text-slate-700">{user?.id || profile?._id || "N/A"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Auth status</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">Authenticated</span>
          </div>
        </div>

        <button type="button" onClick={handleLogout} className="mt-6 inline-flex items-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
          Logout
        </button>
      </div>
    </div>
  );
}
