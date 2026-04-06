import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

interface ButtonProps {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  href?: string;
  showArrow?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  variant = "primary",
  children,
  href,
  showArrow = false,
  onClick,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 text-sm";
  const primaryStyles = "bg-gray-900 text-white hover:bg-gray-800 shadow-sm";
  const secondaryStyles =
    "bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200";

  const className = `${baseStyles} ${
    variant === "primary" ? primaryStyles : secondaryStyles
  }`;

  if (href) {
    return (
      <Link to={href} className={className}>
        {children}
        {showArrow && <ArrowRight className="w-4 h-4" />}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
      {showArrow && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}
