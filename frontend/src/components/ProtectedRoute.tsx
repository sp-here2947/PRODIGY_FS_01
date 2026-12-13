import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "./BrandLogo";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F2EA] flex flex-col items-center justify-center gap-4 px-4">
        <BrandLogo variant="dark" size="lg" />
        <div className="flex items-center gap-2.5 text-sm text-[#242923]/70">
          <span className="w-4 h-4 rounded-full border-2 border-[#315747] border-t-transparent animate-spin" />
          <span>Verifying your session…</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
