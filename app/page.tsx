export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 px-6">
      <main className="max-w-xl text-center space-y-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Hello, World
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          A simple webpage built in the agency environment. Clean, minimal, and ready to grow.
        </p>
        <div className="pt-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-slate-600 hover:bg-slate-500 px-6 py-3 text-sm font-medium transition-colors"
          >
            View on GitHub
          </a>
        </div>
      </main>
    </div>
  );
}
