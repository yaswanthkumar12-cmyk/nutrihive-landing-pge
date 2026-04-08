"use client";
/**
 * PlaceholderDashboard — shared skeleton for all role dashboards
 * Props:
 *   roleIcon    — emoji representing the role
 *   roleTitle   — display name of the role
 *   accentColor — hex color for accent elements
 *
 * Auth guard: redirects to /login if no token in localStorage
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  roleIcon: string;
  roleTitle: string;
  accentColor: string;
}

export default function PlaceholderDashboard({ roleIcon, roleTitle, accentColor }: Props) {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [checking, setChecking] = useState(true);

  // ── Auth guard ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }
    // Read user info saved during registration / login
    const name  = localStorage.getItem("reg_name")  || localStorage.getItem("user_name")  || "User";
    const email = localStorage.getItem("reg_email") || localStorage.getItem("user_email") || "";
    setUser({ name, email });
    setChecking(false);
  }, [router]);

  // ── Logout ─────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.clear();
    router.replace("/login");
  };

  // Show nothing while checking auth (avoids flash)
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div
          className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: accentColor, borderTopColor: "transparent" }}
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-white flex flex-col"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');`}</style>

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div
        className="w-full flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "#F0F0F0", maxWidth: "480px", margin: "0 auto", width: "100%" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{roleIcon}</span>
          <span className="font-bold text-[15px]" style={{ color: "#1a1a1a" }}>
            {roleTitle}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="text-[13px] font-semibold transition-opacity hover:opacity-70"
          style={{ color: "#ef4444" }}
          aria-label="Logout"
        >
          Logout
        </button>
      </div>

      {/* ── Main content ────────────────────────────────────────────────── */}
      <div
        className="flex flex-col items-center justify-center flex-1 px-6 py-12 gap-6"
        style={{ maxWidth: "480px", margin: "0 auto", width: "100%" }}
      >
        {/* Role emoji */}
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-sm"
          style={{ background: `${accentColor}14` }}
        >
          {roleIcon}
        </div>

        {/* Coming soon */}
        <div className="text-center">
          <h1 className="text-[26px] font-extrabold mb-2" style={{ color: "#1a1a1a" }}>
            Coming Soon
          </h1>
          <p className="text-[14px]" style={{ color: "#888888" }}>
            The {roleTitle} dashboard is under construction.
            <br />We&apos;re building something great for you.
          </p>
        </div>

        {/* Progress bar decoration */}
        <div className="w-full rounded-full overflow-hidden" style={{ height: "4px", background: "#F0F0F0" }}>
          <div
            className="h-full rounded-full"
            style={{ width: "65%", background: accentColor, transition: "width 1s ease" }}
          />
        </div>
        <p className="text-[12px]" style={{ color: "#AAAAAA" }}>65% complete</p>

        {/* User info card */}
        {user && (
          <div
            className="w-full rounded-2xl p-5 flex items-center gap-4"
            style={{ background: "#F9F9F9", border: "1.5px solid #EFEFEF" }}
          >
            {/* Avatar circle */}
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white flex-shrink-0"
              style={{ background: accentColor }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="font-bold text-[14px] truncate" style={{ color: "#1a1a1a" }}>
                {user.name}
              </div>
              <div className="text-[12px] truncate mt-0.5" style={{ color: "#888888" }}>
                {user.email || "No email on record"}
              </div>
              <div
                className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                style={{ background: `${accentColor}18`, color: accentColor }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
                {roleTitle}
              </div>
            </div>
          </div>
        )}

        {/* Back to login */}
        <button
          onClick={() => router.push("/login")}
          className="w-full font-bold text-[14px] transition-all duration-200 hover:opacity-80"
          style={{
            height: "48px",
            borderRadius: "14px",
            border: `2px solid ${accentColor}`,
            color: accentColor,
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${accentColor}10`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
          }}
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
}
