import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-24">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Using HealthcareJobs</h1>
      <p className="mt-5 max-w-2xl text-base leading-7">Use the listings to explore healthcare roles. Confirm the job details and application requirements with the employer before applying.</p>
      <Link className="mt-7 inline-flex font-semibold underline underline-offset-4" href="/">
        Explore healthcare jobs
      </Link>
    </main>
  );
}
