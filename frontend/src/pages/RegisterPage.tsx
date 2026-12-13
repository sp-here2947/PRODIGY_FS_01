import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { AuthLayout } from "../components/AuthLayout";
import { PasswordStrength } from "../components/PasswordStrength";
import { useToast } from "../components/ToastNotification";
import { useAuth } from "../context/AuthContext";
import { extractApiError } from "../services/api";

export function RegisterPage() {
  const { isAuthenticated, isLoading, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const passwordsMatch =
    confirmPassword.length === 0 || password === confirmPassword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Full name must be at least 2 characters.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setErrorMessage(
        "Password must include at least one letter and one number."
      );
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please verify both fields.");
      return;
    }

    setSubmitting(true);
    try {
      const createdUser = await register({
        full_name: trimmedName,
        email: trimmedEmail,
        password,
      });
      showToast({
        type: "success",
        title: "Account created",
        description: `Welcome to VELORA, ${createdUser.full_name}.`,
      });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message = extractApiError(
        err,
        "Unable to create your account. Please review your details."
      );
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      statement="Build a safer, calmer digital experience."
      subStatement="Every VELORA account is protected with bcrypt password hashing and signed JWT verification."
      leftVisual="botanical"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4775B] mb-2">
            New Membership
          </p>
          <h1 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#242923] tracking-tight">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-[#242923]/70">
            Join VELORA today with encrypted credential protection.
          </p>
        </div>

        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="mb-5 rounded-lg border border-[#C4775B]/50 bg-[#C4775B]/10 px-4 py-3 flex items-start gap-2.5 text-sm text-[#242923]"
          >
            <AlertCircle className="w-4 h-4 text-[#A85F45] shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div>
            <label
              htmlFor="register-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Full name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Mehta"
                className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-4 py-2.5 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-4 py-2.5 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-11 py-2.5 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#242923]/50 hover:text-[#315747] transition-colors p-1"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="register-confirm-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Confirm password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`w-full rounded-lg border bg-[#F5F2EA]/70 pl-10 pr-11 py-2.5 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] ${
                  passwordsMatch
                    ? "border-[#D9D3C7] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
                    : "border-[#C4775B] focus:border-[#C4775B] focus:ring-2 focus:ring-[#C4775B]/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#242923]/50 hover:text-[#315747] transition-colors p-1"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {!passwordsMatch && (
              <p className="mt-1 text-xs text-[#A85F45]">
                Passwords do not match yet.
              </p>
            )}
          </div>

          <PasswordStrength password={password} />

          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="w-full mt-2 rounded-lg bg-[#315747] hover:bg-[#264438] disabled:opacity-65 disabled:cursor-not-allowed text-[#F5F2EA] font-medium text-sm py-3 px-5 transition-colors flex items-center justify-center gap-2 shadow-editorial-sm"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-[#F5F2EA] border-t-transparent animate-spin" />
                <span>Creating account…</span>
              </>
            ) : (
              <>
                <span>Create account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#D9D3C7]" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-[#FAF8F3] px-3 text-[#242923]/50">or</span>
          </div>
        </div>

        <p className="text-center text-sm text-[#242923]/75">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#315747] hover:text-[#C4775B] underline decoration-[#D9D3C7] underline-offset-4 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
