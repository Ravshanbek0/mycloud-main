import { Link } from "react-router-dom";
import { LuLoaderCircle } from "react-icons/lu";
import useReveal from "../lib/useReveal";
import { cn } from "../lib/cn";


/* ------------------------------------------------------------------ Button */
const VARIANTS = {
  primary:
    "bg-brand-500 text-white shadow-sm shadow-brand-500/30 hover:bg-brand-600 focus-visible:ring-brand-500/40",
  accent: "bg-accent-500 text-white shadow-sm shadow-accent-500/30 hover:bg-accent-600 focus-visible:ring-accent-500/40",
  secondary:
    "border border-slate-200 bg-white text-slate-800 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10",
  ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10",
  glass: "border border-white/15 bg-white/10 text-white backdrop-blur hover:bg-white/20",
  white: "bg-white text-slate-900 shadow-sm hover:bg-slate-100",
};
const SIZES = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

export const Button = ({
  as,
  to,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  loading,
  block,
  className,
  children,
  ...props
}) => {
  const cls = cn(
    "inline-flex select-none items-center justify-center whitespace-nowrap rounded-xl font-semibold transition-all duration-200",
    "focus:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]",
    VARIANTS[variant],
    SIZES[size],
    block && "w-full",
    className
  );
  const content = (
    <>
      {loading ? <LuLoaderCircle className="h-4 w-4 animate-spin" /> : Icon && <Icon className="h-4 w-4" />}
      {children}
      {IconRight && <IconRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cn("group", cls)} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cn("group", cls)}
        {...(external ? { target: props.target || "_self", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }
  const Comp = as || "button";
  return (
    <Comp className={cn("group", cls)} disabled={loading || props.disabled} {...props}>
      {content}
    </Comp>
  );
};

/* ------------------------------------------------------------------ Badge */
const TONES = {
  brand: "bg-brand-50 text-brand-700 ring-brand-500/20 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/20",
  accent: "bg-accent-50 text-accent-700 ring-accent-500/20 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-400/20",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  slate: "bg-slate-100 text-slate-700 ring-slate-500/15 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10",
  glass: "bg-white/10 text-white ring-white/15 backdrop-blur",
};
export const Badge = ({ tone = "brand", icon: Icon, className, children }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
      TONES[tone],
      className
    )}
  >
    {Icon && <Icon className="h-3.5 w-3.5" />}
    {children}
  </span>
);

/* ------------------------------------------------------------------ Layout helpers */
export const Container = ({ className, children }) => <div className={cn("container", className)}>{children}</div>;

export const Section = ({ id, className, children, muted }) => (
  <section
    id={id}
    className={cn(
      "relative scroll-mt-24 py-20 sm:py-24",
      muted && "bg-slate-50 dark:bg-white/[0.015]",
      className
    )}
  >
    <Container>{children}</Container>
  </section>
);

export const Eyebrow = ({ children, className, light }) => (
  <p
    className={cn(
      "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]",
      light ? "text-brand-300" : "text-brand-600 dark:text-brand-400",
      className
    )}
  >
    <span className={cn("h-px w-6", light ? "bg-brand-300/60" : "bg-brand-500/50")} />
    {children}
  </p>
);

export const SectionHeading = ({ eyebrow, title, subtitle, align = "center", className, action, stack }) => (
  <Reveal
    className={cn(
      "mb-12 flex flex-col gap-4 sm:mb-14",
      align === "center" ? "mx-auto max-w-2xl items-center text-center" : !stack && "md:flex-row md:items-end md:justify-between",
      className
    )}
  >
    <div className={cn(align === "center" ? "" : "max-w-2xl")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed sm:text-lg">{subtitle}</p>}
    </div>
    {action}
  </Reveal>
);

/** Ekranga kirganda yumshoq paydo bo'ladi. `delay` — ms. */
export const Reveal = ({ as: Comp = "div", delay = 0, className, style, children, ...props }) => {
  const ref = useReveal();
  return (
    <Comp ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms`, ...style }} {...props}>
      {children}
    </Comp>
  );
};

/* ------------------------------------------------------------------ Icon tile */
const TILE = {
  brand: "bg-brand-50 text-brand-600 ring-brand-500/15 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/20",
  accent: "bg-accent-50 text-accent-600 ring-accent-500/15 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-400/20",
  green: "bg-emerald-50 text-emerald-600 ring-emerald-500/15 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  violet: "bg-violet-50 text-violet-600 ring-violet-500/15 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/20",
  sky: "bg-sky-50 text-sky-600 ring-sky-500/15 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/20",
  rose: "bg-rose-50 text-rose-600 ring-rose-500/15 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/20",
};
export const IconTile = ({ icon: Icon, tone = "brand", size = "md", className }) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
      size === "lg" ? "h-12 w-12" : size === "sm" ? "h-9 w-9" : "h-11 w-11",
      TILE[tone],
      className
    )}
  >
    <Icon className={size === "lg" ? "h-6 w-6" : size === "sm" ? "h-[18px] w-[18px]" : "h-5 w-5"} />
  </span>
);

export const Skeleton = ({ className }) => (
  <div className={cn("animate-pulse rounded-lg bg-slate-200/80 dark:bg-white/[0.06]", className)} />
);
