import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-24">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Account and site information</h1>
      <p className="mt-5 max-w-2xl text-base leading-7">The registration form asks for account information to create a profile and enable sign-in. Employer listings can link to separate sites that handle their own applications.</p>
      <Link className="mt-7 inline-flex font-semibold underline underline-offset-4" href="/contact">
        Contact information
      </Link>
    </main>
  );
}
