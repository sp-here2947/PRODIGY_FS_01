import type { ReactNode } from "react";
import { motion } from "motion/react";
import architecturePhoto from "../assets/velora-architecture.jpg";
import { BrandLogo } from "./BrandLogo";
import { BotanicalSprig } from "./BotanicalAccents";
import { RegisterBotanicalComposition } from "./RegisterBotanicalComposition";

interface AuthLayoutProps {
  statement: string;
  subStatement: string;
  leftVisual?: "architecture" | "botanical";
  children: ReactNode;
}

export function AuthLayout({
  statement,
  subStatement,
  leftVisual = "architecture",
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F2EA] text-[#242923] flex items-center justify-center p-0 sm:p-6 lg:p-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1120px] min-h-screen sm:min-h-[680px] bg-[#FAF8F3] sm:rounded-2xl border-0 sm:border sm:border-[#D9D3C7] shadow-editorial overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Section: Forest Green Editorial Panel */}
        <aside className="lg:col-span-5 bg-[#315747] text-[#F5F2EA] relative flex flex-col justify-between overflow-hidden min-h-[300px] lg:min-h-full">
          {leftVisual === "architecture" && (
            <div
              className="absolute -bottom-12 -left-12 w-72 h-72 rounded-full bg-[#F5F2EA]/[0.06] pointer-events-none"
              aria-hidden="true"
            />
          )}
          <div
            className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#C4775B]/[0.14] pointer-events-none"
            aria-hidden="true"
          />

          {/* Botanical decorative overlay */}
          <BotanicalSprig
            className="absolute top-3 right-3 w-36 h-36 pointer-events-none opacity-80"
            color="#F5F2EA"
            accentColor="#C4775B"
          />

          {/* Top Branding & Statement */}
          <div className="relative z-10 px-8 pt-9 pb-6 sm:px-10 sm:pt-11">
            <BrandLogo variant="light" size="md" />

            <div className="mt-8 lg:mt-10 max-w-xs">
              <p className="font-serif text-2xl sm:text-[28px] leading-[1.24] tracking-tight text-[#F5F2EA]">
                {statement}
              </p>
              <p className="mt-3 text-sm text-[#F5F2EA]/75 leading-relaxed">
                {subStatement}
              </p>
            </div>
          </div>

          {leftVisual === "architecture" ? (
            /* Architectural Photo Frame (Login Page) */
            <div className="relative z-10 px-6 pb-6 sm:px-8 sm:pb-8 lg:px-8 lg:pb-8 mt-auto">
              <div className="relative rounded-xl overflow-hidden border border-[#F5F2EA]/20 shadow-editorial-sm bg-[#242923]/20 aspect-[16/10] lg:aspect-[4/3]">
                <motion.img
                  src={architecturePhoto}
                  alt="Minimalist travertine stone architecture surrounded by olive trees in soft warm sunlight"
                  className="w-full h-full object-cover object-center"
                  whileHover={{ scale: 1.035 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <div
                  className="absolute inset-0 bg-[#242923]/10 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] tracking-wider uppercase text-[#F5F2EA]/90">
                  <span className="bg-[#242923]/55 backdrop-blur-[2px] px-2.5 py-1 rounded">
                    Encrypted Session
                  </span>
                  <span className="bg-[#315747]/80 px-2.5 py-1 rounded">
                    VELORA Identity
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Abstract Botanical Composition (Registration Page) */
            <RegisterBotanicalComposition />
          )}
        </aside>

        {/* Right Section: Warm Ivory Form Panel */}
        <main className="lg:col-span-7 bg-[#FAF8F3] flex items-center justify-center px-6 py-10 sm:px-12 sm:py-12 lg:px-16">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </motion.div>
    </div>
  );
}
