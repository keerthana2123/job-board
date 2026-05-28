import { Link } from 'react-router-dom'
import { MapPin, Clock, Bookmark, BookmarkCheck, Users, Wifi } from 'lucide-react'
import { useState } from 'react'

const TYPE_COLORS = {
  'Full-time':  'bg-green-50 text-green-700 ring-green-600/20',
  'Part-time':  'bg-blue-50 text-blue-700 ring-blue-600/20',
  'Contract':   'bg-orange-50 text-orange-700 ring-orange-600/20',
  'Internship': 'bg-purple-50 text-purple-700 ring-purple-600/20',
}

export default function JobCard({ job, featured = false }) {
  const [saved, setSaved] = useState(() => {
    const s = JSON.parse(localStorage.getItem('savedJobs') || '[]')
    return s.includes(job.id)
  })

  const toggleSave = (e) => {
    e.preventDefault()
    const current = JSON.parse(localStorage.getItem('savedJobs') || '[]')
    const updated = saved ? current.filter((id) => id !== job.id) : [...current, job.id]
    localStorage.setItem('savedJobs', JSON.stringify(updated))
    setSaved(!saved)
  }

  return (
    <Link
      to={`/jobs/${job.id}`}
      className={`group relative bg-white rounded-xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 block ${
        featured ? 'border-brand-200 shadow-sm shadow-brand-100' : 'border-gray-200 hover:border-brand-200'
      }`}
    >
      {featured && (
        <div className="absolute top-4 left-4">
          <span className="bg-brand-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">Featured</span>
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src={job.logo}
                alt={job.company}
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentNode.innerHTML = `<span class="text-lg font-bold text-brand-600">${job.company[0]}</span>`
                }}
              />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{job.company}</p>
              <h3 className="text-gray-900 font-semibold text-base leading-snug group-hover:text-brand-600 transition-colors">
                {job.title}
              </h3>
            </div>
          </div>
          <button
            onClick={toggleSave}
            className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
              saved ? 'text-brand-600 bg-brand-50' : 'text-gray-400 hover:text-brand-600 hover:bg-brand-50'
            }`}
            title={saved ? 'Remove from saved' : 'Save job'}
          >
            {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {job.location}
          </span>
          {job.remote && (
            <span className="flex items-center gap-1 text-brand-600">
              <Wifi className="w-3.5 h-3.5" />
              Remote OK
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {job.postedAt}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {job.applicants} applicants
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-md font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-brand-700 font-semibold text-sm">{job.salary}</span>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ring-1 ring-inset ${
              TYPE_COLORS[job.type] || 'bg-gray-50 text-gray-700 ring-gray-600/20'
            }`}
          >
            {job.type}
          </span>
        </div>
      </div>
    </Link>
  )
}
