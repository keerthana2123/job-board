import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin, Clock, Users, Wifi, Bookmark, BookmarkCheck,
  ArrowLeft, CheckCircle, DollarSign, Tag, ChevronRight, Share2
} from 'lucide-react'
import { jobs } from '../data/jobs'

export default function JobDetail() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const job       = jobs.find((j) => j.id === Number(id))

  const [saved, setSaved] = useState(() => {
    const s = JSON.parse(localStorage.getItem('savedJobs') || '[]')
    return s.includes(Number(id))
  })
  const [applied, setApplied] = useState(false)
  const [showModal, setShowModal] = useState(false)

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Job not found</h2>
          <Link to="/jobs" className="text-brand-600 hover:text-brand-700 font-medium">
            Back to jobs
          </Link>
        </div>
      </div>
    )
  }

  const toggleSave = () => {
    const current = JSON.parse(localStorage.getItem('savedJobs') || '[]')
    const updated = saved ? current.filter((i) => i !== job.id) : [...current, job.id]
    localStorage.setItem('savedJobs', JSON.stringify(updated))
    setSaved(!saved)
  }

  const handleApply = () => {
    setShowModal(true)
  }

  const confirmApply = () => {
    setApplied(true)
    setShowModal(false)
  }

  const similar = jobs.filter((j) => j.category === job.category && j.id !== job.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Apply Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Apply for {job.title}</h3>
            <p className="text-gray-500 mb-6">
              You are about to apply for <strong>{job.title}</strong> at <strong>{job.company}</strong>.
              In a real app, this would open the application form.
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmApply}
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-semibold transition-colors"
              >
                Confirm Apply
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-200 text-gray-700 hover:bg-gray-50 py-3 rounded-xl font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-brand-600 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <ChevronRight className="w-3 h-3" />
          <Link to="/jobs" className="hover:text-brand-600 transition-colors">Jobs</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900 font-medium truncate">{job.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="w-10 h-10 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentNode.innerHTML = `<span class="text-2xl font-bold text-brand-600">${job.company[0]}</span>`
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-brand-600 font-semibold mb-1">{job.company}</p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">{job.title}</h1>
                </div>
              </div>

              {/* Meta badges */}
              <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-6">
                <span className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg">
                  <MapPin className="w-4 h-4 text-gray-400" /> {job.location}
                </span>
                {job.remote && (
                  <span className="flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded-lg">
                    <Wifi className="w-4 h-4" /> Remote OK
                  </span>
                )}
                <span className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg">
                  <Clock className="w-4 h-4 text-gray-400" /> {job.postedAt}
                </span>
                <span className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg">
                  <Users className="w-4 h-4 text-gray-400" /> {job.applicants} applicants
                </span>
                <span className="flex items-center gap-1.5 bg-brand-50 border border-brand-200 text-brand-700 px-3 py-1.5 rounded-lg font-semibold">
                  <DollarSign className="w-4 h-4" /> {job.salary}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Tag className="w-4 h-4 text-gray-400 mt-0.5" />
                {job.tags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-lg font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex items-center gap-3">
                {applied ? (
                  <div className="flex-1 flex items-center gap-2 justify-center bg-green-50 border border-green-200 text-green-700 py-3 rounded-xl font-semibold">
                    <CheckCircle className="w-5 h-5" /> Applied Successfully
                  </div>
                ) : (
                  <button
                    onClick={handleApply}
                    className="flex-1 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white py-3 rounded-xl font-semibold transition-colors"
                  >
                    Apply Now
                  </button>
                )}
                <button
                  onClick={toggleSave}
                  className={`p-3 rounded-xl border transition-colors ${
                    saved
                      ? 'bg-brand-50 border-brand-200 text-brand-600'
                      : 'border-gray-200 text-gray-500 hover:border-brand-200 hover:text-brand-600 hover:bg-brand-50'
                  }`}
                  title={saved ? 'Remove from saved' : 'Save job'}
                >
                  {saved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                </button>
                <button className="p-3 rounded-xl border border-gray-200 text-gray-500 hover:border-brand-200 hover:text-brand-600 hover:bg-brand-50 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">About This Role</h2>
              <p className="text-gray-600 leading-relaxed">{job.description}</p>
            </div>

            {/* Responsibilities */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Company Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">About the Company</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="w-6 h-6 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentNode.innerHTML = `<span class="font-bold text-brand-600">${job.company[0]}</span>`
                    }}
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{job.company}</div>
                  <div className="text-xs text-gray-500">{job.category}</div>
                </div>
              </div>
              <Link
                to={`/jobs?q=${encodeURIComponent(job.company)}`}
                className="block text-center text-sm text-brand-600 hover:text-brand-700 font-medium border border-brand-200 rounded-lg py-2 hover:bg-brand-50 transition-colors"
              >
                View all {job.company} jobs
              </Link>
            </div>

            {/* Benefits */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Benefits</h3>
              <div className="flex flex-wrap gap-2">
                {job.benefits.map((b) => (
                  <span key={b} className="bg-green-50 text-green-700 border border-green-200 text-xs px-3 py-1.5 rounded-lg font-medium">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Job Type */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Job Details</h3>
              <dl className="space-y-3">
                {[
                  { label: 'Type',     value: job.type     },
                  { label: 'Category', value: job.category },
                  { label: 'Salary',   value: job.salary   },
                  { label: 'Location', value: job.location },
                  { label: 'Posted',   value: job.postedAt },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between gap-2">
                    <dt className="text-xs text-gray-500 font-medium">{label}</dt>
                    <dd className="text-xs text-gray-800 font-semibold text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Similar Jobs */}
            {similar.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Similar Jobs</h3>
                <div className="space-y-3">
                  {similar.map((j) => (
                    <Link key={j.id} to={`/jobs/${j.id}`} className="flex items-start gap-3 group">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                        <img
                          src={j.logo}
                          alt={j.company}
                          className="w-5 h-5 object-contain"
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.parentNode.innerHTML = `<span class="text-xs font-bold text-brand-600">${j.company[0]}</span>`
                          }}
                        />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-800 group-hover:text-brand-600 transition-colors leading-snug">
                          {j.title}
                        </div>
                        <div className="text-xs text-gray-500">{j.company} · {j.salary}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
