import { useMemo, useState } from 'react'
import jobsData from './data/jobs.json'

type Job = {
  id: string
  title: string
  company: string
  city: string
  experience: string
  posted_on: string
  url: string
}

const jobs = jobsData as Job[]

function normalizeCity(city: string) {
  const value = city.trim().toLowerCase()

  const aliases: Record<string, string> = {
    bangalore: 'Bengaluru',
    gurgaon: 'Gurugram',
    delhi: 'New Delhi',
    'navi mumbai': 'Mumbai',
  }

  return aliases[value] || city.trim().replace(/\b\w/g, c => c.toUpperCase())
}

function isFresher(experience: string) {
  const value = experience.toLowerCase()

  if (value.includes('fresher') || value.includes('intern')) return true

  const numbers = value.match(/\d+/g)
  return numbers ? Number(numbers[0]) <= 1 : false
}

function App() {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All locations')

  const fresherJobs = useMemo(
    () => jobs.filter(job => isFresher(job.experience)),
    []
  )

  const cities = useMemo(
    () => [...new Set(fresherJobs.map(job => normalizeCity(job.city)))].sort(),
    [fresherJobs]
  )

  const filteredJobs = useMemo(() => {
    return fresherJobs.filter(job => {
      const matchesSearch =
        `${job.title} ${job.company} ${job.city}`
          .toLowerCase()
          .includes(search.toLowerCase().trim())

      const matchesCity =
        city === 'All locations' || normalizeCity(job.city) === city

      return matchesSearch && matchesCity
    })
  }, [fresherJobs, search, city])

  return (
    <main className="min-h-screen bg-[#090d16] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold tracking-tight">
            firststep<span className="text-blue-500">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-400 sm:flex">
            <a href="#jobs" className="transition hover:text-white">Find jobs</a>
            <span>For freshers</span>
          </div>

          <a
            href="#jobs"
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium transition hover:bg-blue-500"
          >
            Explore jobs <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-20 md:pb-20 md:pt-28">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            A better place to start your career
          </div>

          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
            Your first job
            <br />
            <span className="text-slate-500">starts somewhere.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 md:text-lg">
            Good opportunities shouldn't be hard to find.
            Discover fresher-friendly roles and take your first step forward.
          </p>

          <a
            href="#jobs"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-50"
          >
            Find your opportunity <span>→</span>
          </a>
        </div>

        <div className="mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-white/10 pt-7 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-semibold">{fresherJobs.length}</p>
            <p className="mt-1 text-sm text-slate-500">Fresher-friendly jobs</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">{cities.length}</p>
            <p className="mt-1 text-sm text-slate-500">Locations</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-3xl font-semibold">01</p>
            <p className="mt-1 text-sm text-slate-500">Your next step</p>
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section id="jobs" className="border-t border-white/10 bg-[#0c111c]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              The opportunity board
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Find your starting point.
            </h2>
            <p className="mt-3 text-slate-400">
              Explore roles that welcome people at the beginning of their careers.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8 flex flex-col gap-3 md:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#111827] px-4 py-3.5 focus-within:border-blue-500/60">
              <span className="text-lg text-slate-500" aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search job title or company..."
                aria-label="Search jobs"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="text-sm text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </div>


            <div className="relative w-full md:w-56">
              <select
                value={city}
                onChange={e => setCity(e.target.value)}
                aria-label="Filter by city"
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#111827] py-3.5 pl-4 pr-12 text-sm text-slate-300 outline-none transition focus:border-blue-500/60 cursor-pointer"
              >
                <option>All locations</option>
                {cities.map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>

              <svg
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>

          </div>

          {/* Results heading */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Showing <span className="font-semibold text-white">{filteredJobs.length}</span> opportunities
            </p>
            <span className="text-xs text-slate-500">Fresher-friendly roles</span>
          </div>

          {/* Job list */}
          <div className="overflow-hidden rounded-xl border border-white/10">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="group flex flex-col gap-5 border-b border-white/10 bg-[#101725] p-5 transition hover:bg-[#151f30] last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:px-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1b2638] text-lg font-semibold text-blue-400">
                    {job.company.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-semibold text-white transition group-hover:text-blue-400">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{job.company}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                        {normalizeCity(job.city)}
                      </span>
                      <span className="rounded-md bg-blue-500/10 px-2.5 py-1 text-xs text-blue-300">
                        {job.experience}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <span className="text-xs text-slate-500">
                    {new Date(job.posted_on + 'T00:00:00').toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>

                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-blue-500 hover:bg-blue-500/10"
                  >
                    Apply now ↗
                  </a>
                </div>
              </article>
            ))}

            {filteredJobs.length === 0 && (
              <div className="bg-[#101725] px-6 py-16 text-center">
                <p className="text-lg font-semibold">No opportunities found.</p>
                <p className="mt-2 text-sm text-slate-400">
                  Try another search term or choose a different location.
                </p>
                <button
                  onClick={() => {
                    setSearch('')
                    setCity('All locations')
                  }}
                  className="mt-5 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-bold">
            firststep<span className="text-blue-500">.</span>
          </p>
          <p className="text-xs text-slate-500">
            A starting point for what comes next.
          </p>
          <p className="text-xs text-slate-600">Built for the next generation.</p>
        </div>
      </footer>
    </main>
  )
}

export default App
