import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  Home,
  KeyRound,
  Lock,
  LogOut,
  Menu,
  RefreshCw,
  Shield,
  ShieldCheck,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { DashboardBannerBotanical } from "../components/BotanicalAccents";
import { PasswordStrength } from "../components/PasswordStrength";
import { useToast } from "../components/ToastNotification";
import { useAuth } from "../context/AuthContext";
import { authApi, extractApiError } from "../services/api";

type DashboardSection = "overview" | "profile" | "security";

function formatShortMonthYear(dateIso: string): string {
  const parsed = new Date(dateIso);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatFullDateTime(dateIso: string | null): string {
  if (!dateIso) return "First active session";
  const parsed = new Date(dateIso);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function DashboardPage() {
  const { user, tokenExpiresAt, logout, refreshUser, setUserData } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] =
    useState<DashboardSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Profile form state
  const [profileName, setProfileName] = useState(user?.full_name ?? "");
  const [savingProfile, setSavingProfile] = useState(false);

  // Security password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [verifyingSession, setVerifyingSession] = useState(false);

  if (!user) return null;

  const firstName = user.full_name.split(" ")[0] || user.full_name;
  const userInitial = user.full_name.charAt(0).toUpperCase() || "V";
  const roleLabel =
    user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase();

  const navItems: Array<{
    id: DashboardSection;
    label: string;
    icon: typeof Home;
  }> = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "profile", label: "Profile", icon: UserIcon },
    { id: "security", label: "Security", icon: Shield },
  ];

  const handleSelectSection = (section: DashboardSection) => {
    setActiveSection(section);
    if (section === "profile") {
      setProfileName(user.full_name);
    }
    setMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    await logout();
    showToast({
      type: "info",
      title: "Signed out",
      description: "Your local session token has been cleared.",
    });
    navigate("/login", { replace: true });
  };

  const handleProfileSave = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = profileName.trim();
    if (cleaned.length < 2) {
      showToast({
        type: "error",
        title: "Invalid name",
        description: "Full name must contain at least 2 characters.",
      });
      return;
    }

    setSavingProfile(true);
    try {
      const updated = await authApi.updateProfile({ full_name: cleaned });
      setUserData(updated);
      setProfileName(updated.full_name);
      showToast({
        type: "success",
        title: "Profile updated",
        description: "Your updated name has been saved to the database.",
      });
    } catch (err) {
      showToast({
        type: "error",
        title: "Update failed",
        description: extractApiError(err, "Could not update profile."),
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      showToast({
        type: "error",
        title: "Missing password",
        description: "Please enter your current password.",
      });
      return;
    }
    if (newPassword.length < 8) {
      showToast({
        type: "error",
        title: "Weak password",
        description: "New password must be at least 8 characters long.",
      });
      return;
    }
    if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
      showToast({
        type: "error",
        title: "Password requirements",
        description: "New password must contain at least one letter and one number.",
      });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showToast({
        type: "error",
        title: "Passwords do not match",
        description: "Please confirm your new password accurately.",
      });
      return;
    }

    setSavingPassword(true);
    try {
      await authApi.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      showToast({
        type: "success",
        title: "Password changed",
        description: "Your new bcrypt-hashed password is now active.",
      });
    } catch (err) {
      showToast({
        type: "error",
        title: "Password update failed",
        description: extractApiError(err, "Unable to update password."),
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleVerifySession = async () => {
    setVerifyingSession(true);
    try {
      await refreshUser();
      showToast({
        type: "success",
        title: "Session verified",
        description: "JWT signature and database account state confirmed.",
      });
    } finally {
      setVerifyingSession(false);
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#315747] text-[#F5F2EA]">
      <div className="px-6 pt-7 pb-6 border-b border-[#F5F2EA]/10 flex items-center justify-between">
        <BrandLogo variant="light" size="md" />
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden text-[#F5F2EA]/80 hover:text-[#F5F2EA] p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1.5" aria-label="Dashboard">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectSection(item.id)}
              className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                isActive
                  ? "text-[#F5F2EA]"
                  : "text-[#F5F2EA]/75 hover:text-[#F5F2EA] hover:bg-[#F5F2EA]/[0.06]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-[#244235] border border-[#F5F2EA]/10"
                />
              )}
              <Icon className="w-4 h-4 relative z-10 shrink-0 text-[#C4775B]" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-5 border-t border-[#F5F2EA]/10 space-y-3">
        <div className="px-3 py-2.5 rounded-lg bg-[#244235]/70 border border-[#F5F2EA]/10">
          <p className="text-[11px] uppercase tracking-widest text-[#F5F2EA]/60">
            Signed in as
          </p>
          <p className="text-sm font-medium text-[#F5F2EA] truncate mt-0.5">
            {user.email}
          </p>
        </div>

        <motion.button
          type="button"
          onClick={handleSignOut}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-[#F5F2EA]/85 hover:text-[#F5F2EA] hover:bg-[#C4775B]/20 transition-colors"
        >
          <LogOut className="w-4 h-4 text-[#C4775B]" />
          <span>Sign out</span>
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F2EA] text-[#242923] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#D9D3C7] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#242923]/40 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 w-64 z-50 lg:hidden shadow-editorial"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-[#FAF8F3] border-b border-[#D9D3C7] px-5 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg border border-[#D9D3C7] text-[#242923] hover:bg-[#F5F2EA] transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4775B] font-semibold">
                Dashboard
              </p>
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#242923] capitalize leading-tight">
                {activeSection}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#D9D3C7] bg-[#F5F2EA] text-xs font-medium text-[#315747]">
              <span className="w-2 h-2 rounded-full bg-[#315747]" />
              Authenticated Session
            </span>
            <button
              type="button"
              onClick={() => handleSelectSection("profile")}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-lg border border-[#D9D3C7] bg-[#F5F2EA] hover:border-[#315747]/50 transition-colors"
            >
              <span className="w-7 h-7 rounded-md bg-[#315747] text-[#F5F2EA] text-xs font-semibold flex items-center justify-center">
                {userInitial}
              </span>
              <span className="text-sm font-medium text-[#242923] hidden sm:inline max-w-[160px] truncate">
                {user.full_name}
              </span>
            </button>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 px-5 sm:px-8 lg:px-10 py-8 max-w-6xl w-full mx-auto">
          <AnimatePresence mode="wait">
            {activeSection === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Welcome Hero Banner */}
                <section className="relative overflow-hidden rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] shadow-editorial-sm px-6 py-7 sm:px-9 sm:py-9">
                  <div className="relative z-10 max-w-xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4775B] mb-2">
                      VELORA Member Workspace
                    </p>
                    <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#242923] tracking-tight">
                      Welcome back, {firstName}.
                    </h1>
                    <p className="mt-2.5 text-sm sm:text-base text-[#242923]/75 leading-relaxed">
                      Good to see you again. Your account credentials and JWT
                      session were verified directly by the VELORA backend.
                    </p>
                  </div>
                  <DashboardBannerBotanical className="hidden md:block absolute right-0 bottom-0 w-72 h-40 pointer-events-none" />
                </section>

                {/* Status Metric Cards */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-[#D9D3C7] bg-[#FAF8F3] p-5 shadow-editorial-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#242923]/60">
                        Account Status
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#315747]/10 text-[#315747] flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 font-serif text-2xl font-semibold text-[#242923]">
                      {user.is_active ? "Active" : "Inactive"}
                    </p>
                    <p className="mt-1 text-xs text-[#242923]/65">
                      Verified SQLite record · ID #{user.id}
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-[#D9D3C7] bg-[#FAF8F3] p-5 shadow-editorial-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#242923]/60">
                        User Role
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#315747]/10 text-[#315747] flex items-center justify-center">
                        <Users className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 font-serif text-2xl font-semibold text-[#242923]">
                      {roleLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#242923]/65">
                      Role-based access claim active
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-[#D9D3C7] bg-[#FAF8F3] p-5 shadow-editorial-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#242923]/60">
                        Member Since
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#C4775B]/15 text-[#A85F45] flex items-center justify-center">
                        <Calendar className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 font-serif text-2xl font-semibold text-[#242923]">
                      {formatShortMonthYear(user.created_at)}
                    </p>
                    <p className="mt-1 text-xs text-[#242923]/65">
                      Joined {formatFullDateTime(user.created_at)}
                    </p>
                  </motion.div>
                </section>

                {/* Member Information & Security Snapshot */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] p-6 sm:p-7 shadow-editorial-sm">
                    <div className="flex items-center justify-between pb-4 border-b border-[#D9D3C7]">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#242923]">
                          Profile Details
                        </h3>
                        <p className="text-xs text-[#242923]/65 mt-0.5">
                          Live identity retrieved from /api/users/me
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectSection("profile")}
                        className="text-xs font-semibold text-[#315747] hover:text-[#C4775B] transition-colors"
                      >
                        Edit profile →
                      </button>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-6">
                      <div className="w-20 h-20 rounded-2xl bg-[#D9D3C7]/60 border border-[#D9D3C7] flex items-center justify-center shrink-0">
                        <span className="font-serif text-3xl font-semibold text-[#315747]">
                          {userInitial}
                        </span>
                      </div>

                      <dl className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-x-5 gap-y-4 text-sm">
                        <div className="sm:col-span-5">
                          <dt className="text-xs uppercase tracking-wider text-[#242923]/55">
                            Full Name
                          </dt>
                          <dd className="font-medium text-[#242923] mt-0.5">
                            {user.full_name}
                          </dd>
                        </div>
                        <div className="sm:col-span-7 min-w-0">
                          <dt className="text-xs uppercase tracking-wider text-[#242923]/55">
                            Email Address
                          </dt>
                          <dd className="font-medium text-[#242923] mt-0.5 break-words">
                            {user.email}
                          </dd>
                        </div>
                        <div className="sm:col-span-5">
                          <dt className="text-xs uppercase tracking-wider text-[#242923]/55">
                            Assigned Role
                          </dt>
                          <dd className="font-medium text-[#242923] mt-0.5">
                            {roleLabel}
                          </dd>
                        </div>
                        <div className="sm:col-span-7">
                          <dt className="text-xs uppercase tracking-wider text-[#242923]/55">
                            Last Sign-In
                          </dt>
                          <dd className="font-medium text-[#242923] mt-0.5">
                            {formatFullDateTime(user.last_login_at)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] p-6 sm:p-7 shadow-editorial-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-[#D9D3C7]">
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-[#242923]">
                            Account Security
                          </h3>
                          <p className="text-xs text-[#242923]/65 mt-0.5">
                            Active session &amp; encryption standards
                          </p>
                        </div>
                        <ShieldCheck className="w-5 h-5 text-[#315747]" />
                      </div>

                      <ul className="mt-5 space-y-3.5 text-sm">
                        <li className="flex items-center justify-between">
                          <span className="text-[#242923]/70">
                            Password Storage
                          </span>
                          <span className="font-medium text-[#315747]">
                            bcrypt Salted Hash
                          </span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-[#242923]/70">
                            Session Token
                          </span>
                          <span className="font-medium text-[#242923]">
                            Signed JWT (HS256)
                          </span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-[#242923]/70">
                            Token Expires
                          </span>
                          <span className="font-medium text-[#242923] text-right">
                            {formatFullDateTime(tokenExpiresAt)}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectSection("security")}
                      className="mt-6 w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA] hover:border-[#315747] text-sm font-medium text-[#242923] py-2.5 px-4 transition-colors"
                    >
                      Manage Security &amp; Password
                    </button>
                  </div>
                </section>
              </motion.div>
            )}

            {activeSection === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="max-w-2xl space-y-6"
              >
                <div className="rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] p-6 sm:p-8 shadow-editorial-sm">
                  <div className="pb-5 border-b border-[#D9D3C7] flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#315747] text-[#F5F2EA] font-serif text-2xl font-semibold flex items-center justify-center">
                      {userInitial}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#242923]">
                        Member Profile
                      </h3>
                      <p className="text-sm text-[#242923]/70">
                        Update your display name stored in the VELORA database.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleProfileSave} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="profile-fullname"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="profile-fullname"
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 px-4 py-2.5 text-sm text-[#242923] focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={user.email}
                          disabled
                          className="w-full rounded-lg border border-[#D9D3C7] bg-[#E7E2D8]/50 px-4 py-2.5 text-sm text-[#242923]/70 cursor-not-allowed"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5">
                          Role
                        </label>
                        <input
                          type="text"
                          value={roleLabel}
                          disabled
                          className="w-full rounded-lg border border-[#D9D3C7] bg-[#E7E2D8]/50 px-4 py-2.5 text-sm text-[#242923]/70 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={savingProfile}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.99 }}
                        className="rounded-lg bg-[#315747] hover:bg-[#264438] disabled:opacity-65 text-[#F5F2EA] text-sm font-medium px-5 py-2.5 transition-colors shadow-editorial-sm"
                      >
                        {savingProfile ? "Saving changes…" : "Save profile"}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {activeSection === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-7 rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] p-6 sm:p-8 shadow-editorial-sm">
                  <div className="pb-5 border-b border-[#D9D3C7] flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#315747]/10 text-[#315747] flex items-center justify-center">
                      <KeyRound className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#242923]">
                        Update Password
                      </h3>
                      <p className="text-sm text-[#242923]/70">
                        Re-encrypt your account credentials with a fresh bcrypt
                        hash.
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={handlePasswordChange}
                    className="mt-6 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="current-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
                      >
                        Current password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="current-password"
                          type={showCurrentPw ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-11 py-2.5 text-sm text-[#242923] focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPw((p) => !p)}
                          aria-label={
                            showCurrentPw
                              ? "Hide current password"
                              : "Show current password"
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#242923]/50 hover:text-[#315747] p-1"
                        >
                          {showCurrentPw ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="new-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
                      >
                        New password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#242923]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="new-password"
                          type={showNewPw ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Minimum 8 characters"
                          className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 pl-10 pr-11 py-2.5 text-sm text-[#242923] focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPw((p) => !p)}
                          aria-label={
                            showNewPw
                              ? "Hide new password"
                              : "Show new password"
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#242923]/50 hover:text-[#315747] p-1"
                        >
                          {showNewPw ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="confirm-new-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#242923]/75 mb-1.5"
                      >
                        Confirm new password
                      </label>
                      <input
                        id="confirm-new-password"
                        type={showNewPw ? "text" : "password"}
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full rounded-lg border border-[#D9D3C7] bg-[#F5F2EA]/70 px-4 py-2.5 text-sm text-[#242923] focus:outline-none focus:bg-[#FAF8F3] focus:border-[#315747] focus:ring-2 focus:ring-[#315747]/15"
                      />
                    </div>

                    <PasswordStrength password={newPassword} />

                    <motion.button
                      type="submit"
                      disabled={savingPassword}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.99 }}
                      className="rounded-lg bg-[#315747] hover:bg-[#264438] disabled:opacity-65 text-[#F5F2EA] text-sm font-medium px-5 py-2.5 transition-colors shadow-editorial-sm"
                    >
                      {savingPassword ? "Updating password…" : "Update password"}
                    </motion.button>
                  </form>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl border border-[#D9D3C7] bg-[#FAF8F3] p-6 shadow-editorial-sm">
                    <h3 className="font-serif text-xl font-semibold text-[#242923]">
                      JWT Session Diagnostics
                    </h3>
                    <p className="text-xs text-[#242923]/65 mt-1">
                      Verify live authentication state with FastAPI.
                    </p>

                    <dl className="mt-5 space-y-3 text-sm border-t border-[#D9D3C7] pt-4">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#242923]/65">Status</dt>
                        <dd className="font-semibold text-[#315747]">
                          Authenticated
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#242923]/65">Subject ID</dt>
                        <dd className="font-medium text-[#242923]">
                          user:{user.id}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#242923]/65">Signing Algorithm</dt>
                        <dd className="font-medium text-[#242923]">HS256</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#242923]/65">Expires At</dt>
                        <dd className="font-medium text-[#242923] text-right">
                          {formatFullDateTime(tokenExpiresAt)}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleVerifySession}
                      disabled={verifyingSession}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9D3C7] bg-[#F5F2EA] hover:border-[#315747] text-sm font-medium text-[#242923] py-2.5 px-4 transition-colors"
                    >
                      <RefreshCw
                        className={`w-4 h-4 text-[#315747] ${
                          verifyingSession ? "animate-spin" : ""
                        }`}
                      />
                      <span>
                        {verifyingSession
                          ? "Verifying with backend…"
                          : "Verify Session Now"}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
