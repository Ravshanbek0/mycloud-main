import { LuCloud } from "react-icons/lu";
import { cn } from "../lib/cn";

/** MyCloud belgisi — kabinetdagi bilan bir xil. `inverted` — har doim oq matn (qorong'i fon uchun). */
const Logo = ({ className, inverted = false }) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-logo text-white shadow-sm ring-1 ring-inset ring-white/15">
      <LuCloud className="h-5 w-5" strokeWidth={2.4} />
    </span>
    <span className={cn("text-[19px] font-bold tracking-tight", inverted ? "text-white" : "text-logo dark:text-white")}>
      <span className="text-accent-500">My</span>Cloud
    </span>
  </span>
);

export default Logo;
