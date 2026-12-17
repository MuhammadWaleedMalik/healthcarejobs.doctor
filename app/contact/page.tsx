import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-24">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact HealthcareJobs</h1>
      <p className="mt-5 max-w-2xl text-base leading-7">Questions about a job belong with the employer listed on the posting. Use the account area for your saved jobs and profile details.</p>
      <Link className="mt-7 inline-flex font-semibold underline underline-offset-4" href="/about">
        About HealthcareJobs
      </Link>
    </main>
  );
}
