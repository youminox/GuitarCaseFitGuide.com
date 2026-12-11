import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <span className="eyebrow">404 · Page Not Found</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#111c26]">
        We Could Not Find That Case Fit Guide
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-sm text-[#4b5c6b]">
        Use our interactive Guitar Case Fit Finder to search by guitar model or exact instrument
        dimensions, or browse all 10 verified case silos.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/#finder" className="btn btn-amber shine text-sm">
          Open Guitar Case Fit Finder
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-sm">
          Browse All Case Reviews
        </Link>
      </div>
    </div>
  );
}
