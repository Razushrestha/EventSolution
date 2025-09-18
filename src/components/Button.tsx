import { ReactNode } from "react";

export default function Button({ children, className = "", ...props }: { children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-base font-semibold text-white brand-gradient shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ring-purple-500 ${className}`}
    >
      {children}
    </button>
  );
}
