import Header from "./Header";

/** The rounded purple-haze panel every page opens with (includes the nav). */
export default function HeroShell({ children, className = "" }) {
  return (
    <section className={`shell haze grain relative mt-2 sm:mt-3 ${className}`}>
      <Header />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
