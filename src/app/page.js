export default function Home() {
  return (
    <>
      <div className="flex min-h-[500px] flex-col items-center justify-center rounded-2xl bg-base px-6 text-center text-base">
        <span className="mb-4 rounded-full bg-base/20 px-4 py-2 text-sm">
          Welcome to Our Platform
        </span>

        <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">
          Build Your Ideas Into Reality
        </h1>

        <p className="mt-6 max-w-xl text-lg text-primary-foreground">
          Discover new opportunities, explore innovative solutions, and take
          your next step toward success.
        </p>

        <button className="mt-8 rounded-lg bg-base px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">
          Get Started
        </button>
      </div>
    </>
  );
}
