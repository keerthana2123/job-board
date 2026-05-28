import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Zap, Shield, Globe } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import JobCard from '../components/JobCard'
import { jobs, companies, categories, stats } from '../data/jobs'

const featuredJobs = jobs.filter((j) => j.featured).slice(0, 3)
const recentJobs   = jobs.filter((j) => !j.featured).slice(0, 6)

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-indigo-900 text-white relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-600 rounded-full opacity-20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full opacity-20 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
              <Zap className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-white/90">12,000+ new jobs added this week</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
              Find Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
                Dream Job
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              Connect with top companies hiring right now. Filter by role, location, salary, and work style to find the perfect fit.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <SearchBar large />
          </div>

          {/* Popular searches */}
          <div className="max-w-3xl mx-auto mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-white/50 text-sm">Popular:</span>
            {['Frontend Developer', 'Product Manager', 'UI/UX Designer', 'Data Scientist', 'Remote'].map((term) => (
              <Link
                key={term}
                to={`/jobs?q=${encodeURIComponent(term)}`}
                className="text-sm text-white/70 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1 rounded-full transition-colors"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-extrabold text-brand-600 mb-1">{s.value}</div>
                <div className="text-sm text-gray-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
              <p className="text-gray-500 mt-1">Explore opportunities in your field</p>
            </div>
            <Link
              to="/jobs"
              className="hidden sm:flex items-center gap-1 text-brand-600 hover:text-brand-700 text-sm font-medium"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/jobs?category=${encodeURIComponent(cat.name)}`}
                className="bg-white rounded-xl p-5 text-center border border-gray-200 hover:border-brand-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="text-sm font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {cat.name}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{cat.count} jobs</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Jobs</h2>
              <p className="text-gray-500 mt-1">Hand-picked opportunities from top companies</p>
            </div>
            <Link
              to="/jobs"
              className="hidden sm:flex items-center gap-1 text-brand-600 hover:text-brand-700 text-sm font-medium"
            >
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Jobs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Latest Opportunities</h2>
              <p className="text-gray-500 mt-1">Fresh roles posted by top employers</p>
            </div>
            <Link
              to="/jobs"
              className="hidden sm:flex items-center gap-1 text-brand-600 hover:text-brand-700 text-sm font-medium"
            >
              View all jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Browse All Jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Top Companies Hiring</h2>
              <p className="text-gray-500 mt-1">Join world-class teams at industry leaders</p>
            </div>
            <Link
              to="/companies"
              className="hidden sm:flex items-center gap-1 text-brand-600 hover:text-brand-700 text-sm font-medium"
            >
              All companies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {companies.map((co) => (
              <Link
                key={co.name}
                to={`/jobs?q=${encodeURIComponent(co.name)}`}
                className="bg-white border border-gray-200 hover:border-brand-200 hover:shadow-md rounded-xl p-4 flex flex-col items-center text-center transition-all group"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-2 overflow-hidden">
                  <img
                    src={co.logo}
                    alt={co.name}
                    className="w-8 h-8 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentNode.innerHTML = `<span class="text-xl font-bold text-brand-600">${co.name[0]}</span>`
                    }}
                  />
                </div>
                <div className="text-xs font-semibold text-gray-800 group-hover:text-brand-600 transition-colors">
                  {co.name}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{co.jobs} jobs</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why JobNest CTA */}
      <section className="py-16 bg-gradient-to-br from-brand-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Why job seekers love JobNest</h2>
              <p className="text-white/70 mb-8">
                We make the job search fast, focused, and fair — no fluff, just the best roles from companies that are actually hiring.
              </p>
              <div className="space-y-4">
                {[
                  { icon: TrendingUp, title: 'Curated listings', desc: 'Every job is verified and up-to-date. No ghost listings.' },
                  { icon: Globe,      title: 'Remote-first',     desc: 'Filter for remote, hybrid, or on-site with one click.'  },
                  { icon: Shield,     title: 'Salary transparent', desc: 'Every job includes a salary range. No surprises.'     },
                  { icon: Zap,        title: 'Fast apply',       desc: 'Apply in seconds with your JobNest profile.'           },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-indigo-300" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{title}</div>
                      <div className="text-sm text-white/60">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center">
              <div className="text-5xl font-extrabold text-white mb-2">Get Started</div>
              <p className="text-white/70 mb-6">Create a free profile and let companies find you</p>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 bg-white text-brand-700 hover:bg-gray-100 px-8 py-3.5 rounded-xl font-bold text-lg transition-colors"
              >
                Browse Jobs <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-xs text-white/40 mt-4">Free forever. No credit card required.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
