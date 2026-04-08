"use client";
/**
 * /register — NutriHive Registration Page
 * - Hero image top section (264px) with dark overlay + centered logo
 * - Scrollable bottom card with drag handle
 * - Role-based conditional fields (Nutritionist extras animate in)
 * - POST to /api/v1/customers or /api/v1/nutritionists
 * - On success → /verify-otp with query params
 * - Bottom floating toasts for errors
 */
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────
type Role = "Customer" | "Nutritionist";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: Role;
  qualification: string;
  specialization: string;
  password: string;
}

interface Toast {
  id: number;
  message: string;
  type: "error" | "success";
}

// ─── Validation helpers ───────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{10}$/;
// Min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char
const PWD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

// ─── Eye icon ─────────────────────────────────────────────────────────────────
const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );

// ─── Spinner ──────────────────────────────────────────────────────────────────
const Spinner = () => (
  <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

// ─── Field component ──────────────────────────────────────────────────────────
function Field({
  label, hint, error, children,
}: {
  label: string; hint?: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-semibold tracking-wide uppercase"
        style={{ color: "#555555" }}>
        {label}
      </label>
      {children}
      {hint && !error && (
        <span className="text-[13px]" style={{ color: "#888888" }}>{hint}</span>
      )}
      {error && (
        <span className="text-[13px] text-red-500">{error}</span>
      )}
    </div>
  );
}

// ─── Input component ──────────────────────────────────────────────────────────
function Input({
  type = "text", value, onChange, placeholder, hasError,
  rightSlot,
}: {
  type?: string; value: string; onChange: (v: string) => void;
  placeholder?: string; hasError?: boolean; rightSlot?: React.ReactNode;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 text-[14px] outline-none transition-all duration-200"
        style={{
          background: "#F8F8F8",
          borderRadius: "14px",
          border: `1.5px solid ${hasError ? "#ef4444" : "#E2E2E2"}`,
          color: "#1a1a1a",
          paddingRight: rightSlot ? "44px" : undefined,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = hasError ? "#ef4444" : "#A3B63A";
          e.currentTarget.style.boxShadow = hasError
            ? "0 0 0 3px rgba(239,68,68,0.1)"
            : "0 0 0 3px rgba(163,182,58,0.12)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = hasError ? "#ef4444" : "#E2E2E2";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
      {rightSlot && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          {rightSlot}
        </div>
      )}
    </div>
  );
}

// ─── Select component ─────────────────────────────────────────────────────────
function Select({
  value, onChange, options, hasError,
}: {
  value: string; onChange: (v: string) => void;
  options: string[]; hasError?: boolean;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 text-[14px] outline-none appearance-none transition-all duration-200 cursor-pointer"
        style={{
          background: "#F8F8F8",
          borderRadius: "14px",
          border: `1.5px solid ${hasError ? "#ef4444" : "#E2E2E2"}`,
          color: "#1a1a1a",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "#A3B63A";
          e.currentTarget.style.boxShadow = "0 0 0 3px rgba(163,182,58,0.12)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = hasError ? "#ef4444" : "#E2E2E2";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {/* Chevron */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", email: "", phone: "",
    role: "Customer", qualification: "", specialization: "", password: "",
  });
  const [errors, setErrors]       = useState<Partial<Record<keyof FormData, string>>>({});
  const [showPwd, setShowPwd]     = useState(false);
  const [loading, setLoading]     = useState(false);
  const [toasts, setToasts]       = useState<Toast[]>([]);
  const [showNutri, setShowNutri] = useState(false);
  const nutriRef                  = useRef<HTMLDivElement>(null);
  const toastId                   = useRef(0);

  // Animate nutritionist fields in/out
  useEffect(() => {
    const el = nutriRef.current;
    if (!el) return;
    if (form.role === "Nutritionist") {
      setShowNutri(true);
      el.style.maxHeight = "0px";
      el.style.opacity   = "0";
      requestAnimationFrame(() => {
        el.style.transition = "max-height 0.4s ease, opacity 0.35s ease";
        el.style.maxHeight  = "200px";
        el.style.opacity    = "1";
      });
    } else {
      el.style.transition = "max-height 0.35s ease, opacity 0.25s ease";
      el.style.maxHeight  = "0px";
      el.style.opacity    = "0";
      setTimeout(() => setShowNutri(false), 360);
    }
  }, [form.role]);

  // ── Toast helpers ──────────────────────────────────────────────────────────
  const addToast = (message: string, type: "error" | "success" = "error") => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  // ── Field setter ───────────────────────────────────────────────────────────
  const set = (key: keyof FormData) => (val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // ── Validate ───────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.firstName.trim())          e.firstName     = "First name is required";
    if (!form.lastName.trim())           e.lastName      = "Last name is required";
    if (!EMAIL_RE.test(form.email))      e.email         = "Enter a valid email address";
    if (!PHONE_RE.test(form.phone))      e.phone         = "Phone must be exactly 10 digits";
    if (form.role === "Nutritionist") {
      if (!form.qualification.trim())    e.qualification = "Qualification is required";
      if (!form.specialization.trim())   e.specialization = "Specialization is required";
    }
    if (!PWD_RE.test(form.password))     e.password      =
      "Min 8 chars, uppercase, lowercase, number & special character";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const endpoint = form.role === "Nutritionist"
      ? "/api/v1/nutritionists"
      : "/api/v1/customers";

    const body = form.role === "Nutritionist"
      ? {
          firstName: form.firstName, lastName: form.lastName,
          email: form.email, phone: form.phone,
          qualification: form.qualification, specialization: form.specialization,
          password: form.password,
        }
      : {
          firstName: form.firstName, lastName: form.lastName,
          email: form.email, phone: form.phone, password: form.password,
        };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if ([200, 201, 202].includes(res.status)) {
        // Save basic info to localStorage
        localStorage.setItem("reg_name",  `${form.firstName} ${form.lastName}`);
        localStorage.setItem("reg_email", form.email);
        localStorage.setItem("reg_phone", form.phone);
        localStorage.setItem("reg_role",  form.role);

        // Navigate to OTP verification with query params
        const params = new URLSearchParams({
          email:    form.email,
          password: form.password,
          name:     `${form.firstName} ${form.lastName}`,
          phone:    form.phone,
          role:     form.role,
        });
        router.push(`/verify-otp?${params.toString()}`);
      } else {
        const data = await res.json().catch(() => ({}));
        addToast(data?.message || "Registration failed. Please try again.");
      }
    } catch {
      addToast("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Manrope', sans-serif", background: "#F9F9F9" }}>
      {/* Manrope font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');`}</style>

      {/* ── Hero section (264px) ─────────────────────────────────────────── */}
      <div className="relative flex-shrink-0" style={{ height: "264px" }}>
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
          alt="Healthy food background"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(22,31,1,0.68)" }}
        />
        {/* Centered logo */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-white/20 shadow-xl">
            <Image src="/logo.jpg" alt="NutriHive" width={56} height={56} className="object-cover" />
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-bold text-white tracking-tight">
              Nutri<span style={{ color: "#A3B63A" }}>Hive</span>
            </div>
            <div className="text-[13px] text-white/60 mt-0.5">Expert Nutrition, Delivered</div>
          </div>
        </div>
      </div>

      {/* ── Scrollable card ───────────────────────────────────────────────── */}
      <div
        className="flex-1 overflow-y-auto relative z-10 -mt-6"
        style={{
          background: "#F9F9F9",
          borderRadius: "32px 32px 0 0",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="rounded-full" style={{ width: "70px", height: "4px", background: "#D0D0D0" }} />
        </div>

        <div className="max-w-md mx-auto px-6 pb-12 pt-4">
          <h1 className="text-[22px] font-bold mb-1" style={{ color: "#1a1a1a" }}>
            Create Account
          </h1>
          <p className="text-[13px] mb-6" style={{ color: "#888888" }}>
            Join NutriHive and start your health journey
          </p>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

            {/* First + Last name row */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="First Name" error={errors.firstName}>
                <Input value={form.firstName} onChange={set("firstName")}
                  placeholder="John" hasError={!!errors.firstName} />
              </Field>
              <Field label="Last Name" error={errors.lastName}>
                <Input value={form.lastName} onChange={set("lastName")}
                  placeholder="Doe" hasError={!!errors.lastName} />
              </Field>
            </div>

            {/* Email */}
            <Field label="Email Address" hint="We'll send a verification code here" error={errors.email}>
              <Input type="email" value={form.email} onChange={set("email")}
                placeholder="john@example.com" hasError={!!errors.email} />
            </Field>

            {/* Phone */}
            <Field label="Phone Number" hint="10-digit mobile number" error={errors.phone}>
              <Input type="tel" value={form.phone} onChange={set("phone")}
                placeholder="9876543210" hasError={!!errors.phone} />
            </Field>

            {/* Role */}
            <Field label="I am a" error={errors.role}>
              <Select
                value={form.role}
                onChange={(v) => set("role")(v)}
                options={["Customer", "Nutritionist"]}
              />
            </Field>

            {/* Nutritionist extra fields — animated */}
            <div
              ref={nutriRef}
              style={{ maxHeight: "0px", opacity: 0, overflow: "hidden" }}
            >
              {showNutri && (
                <div className="flex flex-col gap-4 pt-1">
                  <Field label="Qualification" error={errors.qualification}
                    hint="e.g. B.Sc Nutrition, M.Sc Dietetics">
                    <Input value={form.qualification} onChange={set("qualification")}
                      placeholder="B.Sc Nutrition" hasError={!!errors.qualification} />
                  </Field>
                  <Field label="Specialization" error={errors.specialization}
                    hint="e.g. Weight Loss, Sports Nutrition">
                    <Input value={form.specialization} onChange={set("specialization")}
                      placeholder="Weight Loss" hasError={!!errors.specialization} />
                  </Field>
                </div>
              )}
            </div>

            {/* Password */}
            <Field
              label="Password"
              hint="Min 8 chars, uppercase, lowercase, number & special char"
              error={errors.password}
            >
              <Input
                type={showPwd ? "text" : "password"}
                value={form.password}
                onChange={set("password")}
                placeholder="Create a strong password"
                hasError={!!errors.password}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? "Hide password" : "Show password"}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <EyeIcon open={showPwd} />
                  </button>
                }
              />
            </Field>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 font-bold text-[15px] text-white transition-all duration-200 mt-2"
              style={{
                height: "48px",
                borderRadius: "14px",
                background: loading ? "#8fa030" : "#A3B63A",
                boxShadow: loading ? "none" : "0 4px 16px rgba(163,182,58,0.35)",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!loading) (e.currentTarget as HTMLElement).style.background = "#8fa030";
              }}
              onMouseLeave={(e) => {
                if (!loading) (e.currentTarget as HTMLElement).style.background = "#A3B63A";
              }}
            >
              {loading ? <><Spinner /> Registering…</> : "Create Account"}
            </button>

            {/* Footer link */}
            <p className="text-center text-[13px] mt-1" style={{ color: "#888888" }}>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="font-semibold transition-colors"
                style={{ color: "#A3B63A" }}
              >
                Login
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* ── Floating toasts ───────────────────────────────────────────────── */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 items-center pointer-events-none w-full px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-medium text-white shadow-xl pointer-events-auto max-w-sm w-full"
            style={{
              background: t.type === "error" ? "#ef4444" : "#A3B63A",
              animation: "slideUp 0.3s ease",
            }}
          >
            <span>{t.type === "error" ? "⚠️" : "✅"}</span>
            {t.message}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
