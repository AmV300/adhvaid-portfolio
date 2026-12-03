import Link from "next/link";

export function CaseStudyContact() {
  return (
    <section
      aria-labelledby="case-study-contact-title"
      className="bg-[#FAFAF8] px-6 py-16 text-[#111] md:px-12 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-[#111]/20 pt-8 md:grid-cols-2 md:gap-16 md:pt-12">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#777]">Next step</p>
          <h2 id="case-study-contact-title" className="mt-4 max-w-xl text-3xl leading-tight tracking-tight md:text-5xl">
            Interested in how I think?
          </h2>
        </div>
        <div className="md:pt-8">
          <p className="max-w-md leading-relaxed text-[#666]">
            See my experience in the CV, or get in touch to discuss the work.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <a
              href="/documents/adhvaid-mv-resume.pdf"
              download="Adhvaid-MV-CV.pdf"
              className="inline-flex min-h-11 items-center gap-2 border-b border-[#111]/40 hover:border-[#111]"
            >
              Download CV (PDF) <span aria-hidden="true">↓</span>
            </a>
            <a
              href="mailto:adhvaidmv@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 border-b border-[#111]/40 hover:border-[#111]"
            >
              Email Adhvaid <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/#investigations"
              className="inline-flex min-h-11 items-center gap-2 border-b border-[#111]/40 hover:border-[#111]"
            >
              All work <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
