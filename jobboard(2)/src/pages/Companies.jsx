import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Building2, Briefcase } from 'lucide-react'
import { companies, jobs } from '../data/jobs'

const INDUSTRIES = ['All', 'Fintech', 'Design Tools', 'Productivity', 'Dev Tools', 'Travel', 'Music Tech', 'Security', 'Marketing', 'Enterprise', 'DevOps', 'No-Code']

export default function Companies() {
  const [query,    setQuery]    = useState('')
  const [industry, setIndustry] = useState('All')

  const filtered = companies.filter((co) => {
    const matchQ = !query || co.name.toLowerCase().includes(query.toLowerCase())
    const matchI = industry === 'All' || co.industry === industry
    return matchQ && matchI
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-900 to-indigo-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Building2 className="w-10 h-10 mx-auto mb-4 text-indigo-300" />
          <h1 className="text-4xl font-extrabold mb-3">Top Companies Hiring</h1>
          <p className="text-white/70 text-lg mb-8">
            Discover world-class teams and find your next opportunity
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-0 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-400 shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Industry filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              onClick={() => setIndustry(ind)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                industry === ind
                  ? 'bg-brand-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm text-gray-500 mb-5">
          {filtered.length} companies found
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((co) => {
            const companyJobs = jobs.filter((j) =>
              j.company.toLowerCase() === co.name.toLowerCase()
            )
            return (
              <Link
                key={co.name}
                to={`/jobs?q=${encodeURIComponent(co.name)}`}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-brand-200 hover:shadow-lg transition-all group"
              >
                {/* Logo */}
                <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4 overflow-hidden group-hover:border-brand-100 transition-colors">
                  <img
                    src={co.logo}
                    alt={co.name}
                    className="w-9 h-9 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentNode.innerHTML = `<span class="text-2xl font-extrabold text-brand-600">${co.name[0]}</span>`
                    }}
                  />
                </div>

                <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors mb-1">
                  {co.name}
                </h3>
                <p className="text-xs text-gray-400 font-medium mb-4">{co.industry}</p>

                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <Briefcase className="w-4 h-4 text-brand-400" />
                    <span className="font-semibold text-gray-800">{co.jobs}</span> open roles
                  </span>
                </div>

                {companyJobs.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 mb-2">Hiring for</p>
                    <div className="flex flex-wrap gap-1">
                      {companyJobs.slice(0, 2).map((j) => (
                        <span key={j.id} className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-md font-medium">
                          {j.title.length > 20 ? j.title.slice(0, 18) + '…' : j.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </Link>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">🏢</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-500">Try a different search term or industry</p>
          </div>
        )}
      </div>
    </div>
  )
}
