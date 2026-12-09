import HeroShell from "@/components/HeroShell";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <HeroShell className="mb-3">
      <div className="container-x pb-28 pt-16 text-center">
        <p className="eyebrow eyebrow-light">404</p>
        <h1 className="display mt-5 text-[48px] text-white sm:text-[72px]">
          Wrong room. <span className="text-lime">Floor&apos;s this way.</span>
        </h1>
        <div className="mt-10">
          <Button href="/">Back home</Button>
        </div>
      </div>
    </HeroShell>
  );
}
