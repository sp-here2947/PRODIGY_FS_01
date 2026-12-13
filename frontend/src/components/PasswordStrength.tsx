import { Check } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
}

export function evaluatePasswordStrength(password: string) {
  const checks = {
    length: password.length >= 8,
    letter: /[A-Za-z]/.test(password),
    number: /\d/.test(password),
    bonus: password.length >= 12 || /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let label = "Enter a password";
  let barColor = "bg-[#D9D3C7]";
  let textColor = "text-[#242923]/60";

  if (password.length > 0) {
    if (score <= 1) {
      label = "Weak";
      barColor = "bg-[#C4775B]";
      textColor = "text-[#A85F45]";
    } else if (score === 2) {
      label = "Fair";
      barColor = "bg-[#C4775B]";
      textColor = "text-[#A85F45]";
    } else if (score === 3) {
      label = "Good";
      barColor = "bg-[#5D7A6B]";
      textColor = "text-[#315747]";
    } else {
      label = "Strong";
      barColor = "bg-[#315747]";
      textColor = "text-[#315747]";
    }
  }

  return { checks, score, label, barColor, textColor };
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const { checks, score, label, barColor, textColor } =
    evaluatePasswordStrength(password);

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#242923]/70 font-medium">Password strength</span>
        <span className={`font-semibold ${textColor}`}>{label}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <div
            key={segment}
            className={`h-1.5 rounded-sm transition-colors duration-200 ${
              password.length > 0 && score >= segment
                ? barColor
                : "bg-[#D9D3C7]/75"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#242923]/65">
        <span className="inline-flex items-center gap-1">
          <Check
            className={`w-3 h-3 ${
              checks.length ? "text-[#315747]" : "text-[#B8B0A0]"
            }`}
          />
          8+ characters
        </span>
        <span className="inline-flex items-center gap-1">
          <Check
            className={`w-3 h-3 ${
              checks.letter ? "text-[#315747]" : "text-[#B8B0A0]"
            }`}
          />
          At least 1 letter
        </span>
        <span className="inline-flex items-center gap-1">
          <Check
            className={`w-3 h-3 ${
              checks.number ? "text-[#315747]" : "text-[#B8B0A0]"
            }`}
          />
          At least 1 number
        </span>
      </div>
    </div>
  );
}
