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
} from "lucide-react";
import { AuthLayout } from "../components/AuthLayout";
import { useToast } from "../components/ToastNotification";
import { useAuth } from "../context/AuthContext";
import { extractApiError } from "../services/api";

export function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    setSubmitting(true);
    try {
      const signedInUser = await login({
        email: trimmedEmail,
        password,
        remember_me: rememberMe,
      });
      showToast({
        type: "success",
        title: `Welcome back, ${signedInUser.full_name.split(" ")[0]}`,
        description: "Your authenticated session is now active.",
      });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message = extractApiError(
        err,
        "Unable to sign in. Please check your credentials."
      );
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      statement="Your data. Our priority."
      subStatement="Thoughtfully engineered authentication with encrypted credentials and quiet editorial clarity."
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4775B] mb-2">
            Member Access
          </p>
          <h1 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#242923] tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-[#242923]/70">
            Sign in to continue to your VELORA account.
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

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-4 py-3 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-11 py-3 text-sm text-[#242923] placeholder:text-[#242923]/40 transition-all focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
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

          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="velora-checkbox"
              />
              <span className="text-sm text-[#242923]/80">Remember me</span>
            </label>
            <span className="text-xs text-[#242923]/55">
              {rememberMe ? "7-day session" : "Session only"}
            </span>
          </div>

          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="w-full mt-2 rounded-lg bg-[#315747] hover:bg-[#264438] disabled:opacity-65 disabled:cursor-not-allowed text-[#F5F2EA] font-medium text-sm py-3.5 px-5 transition-colors flex items-center justify-center gap-2 shadow-editorial-sm"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-[#F5F2EA] border-t-transparent animate-spin" />
                <span>Signing in…</span>
              </>
            ) : (
              <>
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        <div className="relative my-7">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#D9D3C7]" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-[#FAF8F3] px-3 text-[#242923]/50">or</span>
          </div>
        </div>

        <p className="text-center text-sm text-[#242923]/75">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#315747] hover:text-[#C4775B] underline decoration-[#D9D3C7] underline-offset-4 transition-colors"
          >
            Create account
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
