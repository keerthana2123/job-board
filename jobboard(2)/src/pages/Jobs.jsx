import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import JobCard from '../components/JobCard'
import SearchBar from '../components/SearchBar'
import { jobs } from '../data/jobs'

const ALL_CATEGORIES = ['Engineering', 'Design', 'Product', 'Marketing', 'Data', 'Sales']
const ALL_TYPES      = ['Full-time', 'Part-time', 'Contract', 'Internship']

export default function Jobs() {
  const [searchParams] = useSearchParams()
  const initialQ        = searchParams.get('q')        || ''
  const initialLocation = searchParams.get('location') || ''
  const initialCategory = searchParams.get('category') || ''

  const [filters, setFilters] = useState({
    category:  initialCategory,
    type:      '',
    remote:    false,
    salaryMin: 0,
  })
  const [sortBy,       setSortBy]       = useState('newest')
  const [showFilters,  setShowFilters]  = useState(false)
  const [query,        setQuery]        = useState(initialQ)
  const [locationQ,    setLocationQ]    = useState(initialLocation)

  const filtered = useMemo(() => {
    let list = [...jobs]

    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.tags.some((t) => t.toLowerCase().includes(q)) ||
          j.category.toLowerCase().includes(q)
      )
    }
    if (locationQ) {
      const l = locationQ.toLowerCase()
      list = list.filter(
        (j) => j.location.toLowerCase().includes(l) || (l === 'remote' && j.remote)
      )
    }
    if (filters.category) list = list.filter((j) => j.category === filters.category)
    if (filters.type)     list = list.filter((j) => j.type     === filters.type)
    if (filters.remote)   list = list.filter((j) => j.remote)
    if (filters.salaryMin > 0) list = list.filter((j) => j.salaryMin >= filters.salaryMin)

    if (sortBy === 'salary')     list.sort((a, b) => b.salaryMin - a.salaryMin)
    if (sortBy === 'applicants') list.sort((a, b) => a.applicants - b.applicants)

    return list
  }, [query, locationQ, filters, sortBy])

  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const clearAll = () => {
    setFilters({ category: '', type: '', remote: false, salaryMin: 0 })
    setQuery('')
    setLocationQ('')
  }

  const activeCount =
    (filters.category ? 1 : 0) +
    (filters.type     ? 1 : 0) +
    (filters.remote   ? 1 : 0) +
    (filters.salaryMin > 0 ? 1 : 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top search bar */}
      <div className="bg-white border-b border-gray-200 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SearchBar defaultKeyword={query} defaultLocation={locationQ} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div
                className="flex items-center justify-between p-4 cursor-pointer lg:cursor-default"
                onClick={() => setShowFilters(!showFilters)}
              >
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                  <span className="font-semibold text-gray-900 text-sm">Filters</span>
                  {activeCount > 0 && (
                    <span className="bg-brand-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {activeCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {activeCount > 0 && (
                    <button
                      onClick={(e) => { e.stopPropagation(); clearAll() }}
                      className="text-xs text-red-500 hover:text-red-700 font-medium"
                    >
                      Clear all
                    </button>
                  )}
                  <ChevronDown className={`w-4 h-4 text-gray-400 lg:hidden transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </div>
              </div>

              <div className={`${showFilters ? 'block' : 'hidden'} lg:block border-t border-gray-100`}>
                {/* Category */}
                <div className="p-4 border-b border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Category</p>
                  <div className="space-y-1">
                    {ALL_CATEGORIES.map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="category"
                          checked={filters.category === cat}
                          onChange={() =>
                            updateFilter('category', filters.category === cat ? '' : cat)
                          }
                          className="w-3.5 h-3.5 accent-brand-600"
                        />
                        <span className={`text-sm group-hover:text-brand-600 transition-colors ${filters.category === cat ? 'text-brand-600 font-medium' : 'text-gray-600'}`}>
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Type */}
                <div className="p-4 border-b border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Job Type</p>
                  <div className="space-y-1">
                    {ALL_TYPES.map((type) => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="type"
                          checked={filters.type === type}
                          onChange={() => updateFilter('type', filters.type === type ? '' : type)}
                          className="w-3.5 h-3.5 accent-brand-600"
                        />
                        <span className={`text-sm group-hover:text-brand-600 transition-colors ${filters.type === type ? 'text-brand-600 font-medium' : 'text-gray-600'}`}>
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Remote */}
                <div className="p-4 border-b border-gray-100">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => updateFilter('remote', !filters.remote)}
                      className={`relative w-9 h-5 rounded-full transition-colors ${filters.remote ? 'bg-brand-600' : 'bg-gray-200'}`}
                    >
                      <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${filters.remote ? 'translate-x-4' : ''}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">Remote only</span>
                  </label>
                </div>

                {/* Salary */}
                <div className="p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Min. Salary</p>
                  <div className="space-y-1">
                    {[
                      { label: 'Any',    value: 0       },
                      { label: '$80k+',  value: 80000   },
                      { label: '$100k+', value: 100000  },
                      { label: '$130k+', value: 130000  },
                      { label: '$160k+', value: 160000  },
                    ].map(({ label, value }) => (
                      <label key={label} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="salary"
                          checked={filters.salaryMin === value}
                          onChange={() => updateFilter('salaryMin', value)}
                          className="w-3.5 h-3.5 accent-brand-600"
                        />
                        <span className={`text-sm group-hover:text-brand-600 transition-colors ${filters.salaryMin === value ? 'text-brand-600 font-medium' : 'text-gray-600'}`}>
                          {label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Job List */}
          <div className="flex-1 min-w-0">
            {/* Sort + Result count */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-sm font-semibold text-gray-900">{filtered.length} jobs found</span>
                {(query || locationQ) && (
                  <span className="text-sm text-gray-500 ml-1">
                    {query && `for "${query}"`}
                    {locationQ && ` in "${locationQ}"`}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="newest">Newest</option>
                  <option value="salary">Highest Salary</option>
                  <option value="applicants">Fewest Applicants</option>
                </select>
              </div>
            </div>

            {/* Active filter pills */}
            {activeCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.category && (
                  <span className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 border border-brand-200 text-xs px-3 py-1 rounded-full font-medium">
                    {filters.category}
                    <button onClick={() => updateFilter('category', '')} className="hover:text-brand-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.type && (
                  <span className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 border border-brand-200 text-xs px-3 py-1 rounded-full font-medium">
                    {filters.type}
                    <button onClick={() => updateFilter('type', '')} className="hover:text-brand-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.remote && (
                  <span className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 border border-brand-200 text-xs px-3 py-1 rounded-full font-medium">
                    Remote only
                    <button onClick={() => updateFilter('remote', false)} className="hover:text-brand-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearAll}
                  className="text-brand-600 hover:text-brand-700 font-medium text-sm"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} featured={job.featured} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
