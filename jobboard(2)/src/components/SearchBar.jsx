import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin } from 'lucide-react'

export default function SearchBar({ large = false, defaultKeyword = '', defaultLocation = '' }) {
  const [keyword, setKeyword]   = useState(defaultKeyword)
  const [location, setLocation] = useState(defaultLocation)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim())  params.set('q', keyword.trim())
    if (location.trim()) params.set('location', location.trim())
    navigate(`/jobs?${params.toString()}`)
  }

  const inputClass = large
    ? 'w-full pl-10 pr-3 py-3.5 text-base bg-transparent outline-none placeholder-gray-400 text-gray-900'
    : 'w-full pl-9 pr-3 py-2.5 text-sm bg-transparent outline-none placeholder-gray-400 text-gray-900'

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className={`flex flex-col sm:flex-row bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden ${large ? '' : 'shadow-md'}`}>
        {/* Keyword */}
        <div className="flex-1 flex items-center relative border-b sm:border-b-0 sm:border-r border-gray-100">
          <Search className={`absolute left-3 text-gray-400 ${large ? 'w-5 h-5' : 'w-4 h-4'}`} />
          <input
            type="text"
            placeholder="Job title, skills, or company"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Location */}
        <div className="flex-1 flex items-center relative">
          <MapPin className={`absolute left-3 text-gray-400 ${large ? 'w-5 h-5' : 'w-4 h-4'}`} />
          <input
            type="text"
            placeholder="City, state, or Remote"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Button */}
        <div className={`${large ? 'p-2' : 'p-1.5'} flex-shrink-0`}>
          <button
            type="submit"
            className={`w-full sm:w-auto bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold rounded-xl transition-colors ${
              large ? 'px-8 py-3.5 text-base' : 'px-6 py-2.5 text-sm'
            }`}
          >
            Search Jobs
          </button>
        </div>
      </div>
    </form>
  )
}
