import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, ArrowRight } from 'lucide-react'
import JobCard from '../components/JobCard'
import { jobs } from '../data/jobs'

export default function SavedJobs() {
  const [savedIds, setSavedIds] = useState(() =>
    JSON.parse(localStorage.getItem('savedJobs') || '[]')
  )

  useEffect(() => {
    const handler = () => setSavedIds(JSON.parse(localStorage.getItem('savedJobs') || '[]'))
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  const savedJobs = jobs.filter((j) => savedIds.includes(j.id))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <Bookmark className="w-6 h-6 text-brand-600" />
            <h1 className="text-2xl font-bold text-gray-900">Saved Jobs</h1>
          </div>
          <p className="text-gray-500 ml-9">
            {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {savedJobs.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
            <Bookmark className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-gray-900 mb-2">No saved jobs yet</h2>
            <p className="text-gray-500 mb-6">
              When you save a job, it will appear here so you can easily come back to it.
            </p>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Browse Jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} featured={job.featured} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
