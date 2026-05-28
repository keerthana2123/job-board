import { useState } from 'react'
import { CheckCircle, Briefcase, DollarSign, MapPin, FileText } from 'lucide-react'

const STEPS = ['Job Details', 'Description', 'Review & Post']

export default function PostJob() {
  const [step,      setStep]      = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', company: '', location: '', type: 'Full-time',
    category: 'Engineering', remote: false, salaryMin: '', salaryMax: '',
    description: '', requirements: '', benefits: '', tags: '',
  })

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const labelClass = 'block text-sm font-semibold text-gray-700 mb-1.5'
  const inputClass = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow bg-white'
  const selectClass = inputClass

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Posted!</h2>
          <p className="text-gray-500 mb-6">
            Your listing for <strong>{form.title}</strong> at <strong>{form.company}</strong> has been submitted and will be live shortly.
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setForm({ title:'',company:'',location:'',type:'Full-time',category:'Engineering',remote:false,salaryMin:'',salaryMax:'',description:'',requirements:'',benefits:'',tags:'' }) }}
            className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
          >
            Post Another Job
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Post a Job</h1>
          <p className="text-gray-500">Reach thousands of qualified candidates</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${i <= step ? 'text-brand-600' : 'text-gray-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  i < step  ? 'bg-brand-600 text-white' :
                  i === step ? 'bg-brand-100 text-brand-700 ring-2 ring-brand-600' :
                               'bg-gray-100 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i === step ? 'text-brand-700' : ''}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-8 sm:w-16 h-0.5 mx-1 ${i < step ? 'bg-brand-400' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Step 1 */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-5">
                <Briefcase className="w-5 h-5 text-brand-500" /> Job Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Job Title *</label>
                  <input type="text" placeholder="e.g. Senior Frontend Engineer" value={form.title}
                    onChange={(e) => update('title', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Company Name *</label>
                  <input type="text" placeholder="Your company name" value={form.company}
                    onChange={(e) => update('company', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input type="text" placeholder="e.g. San Francisco, CA" value={form.location}
                    onChange={(e) => update('location', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Job Type</label>
                  <select value={form.type} onChange={(e) => update('type', e.target.value)} className={selectClass}>
                    {['Full-time','Part-time','Contract','Internship'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select value={form.category} onChange={(e) => update('category', e.target.value)} className={selectClass}>
                    {['Engineering','Design','Product','Marketing','Data','Sales'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Salary Range</label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="number" placeholder="Min (e.g. 100000)" value={form.salaryMin}
                      onChange={(e) => update('salaryMin', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                  <span className="text-gray-400 font-medium">to</span>
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="number" placeholder="Max (e.g. 150000)" value={form.salaryMax}
                      onChange={(e) => update('salaryMax', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <div onClick={() => update('remote', !form.remote)}
                  className={`relative w-9 h-5 rounded-full transition-colors ${form.remote ? 'bg-brand-600' : 'bg-gray-200'}`}>
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.remote ? 'translate-x-4' : ''}`} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-700">Remote-friendly</span>
                  <p className="text-xs text-gray-400">Candidates can work fully or partially remote</p>
                </div>
              </label>
            </div>
          )}

          {/* Step 2 */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-5">
                <FileText className="w-5 h-5 text-brand-500" /> Job Description
              </h2>

              <div>
                <label className={labelClass}>Job Description *</label>
                <textarea rows={5} placeholder="Describe the role, team, and what the candidate will work on..."
                  value={form.description} onChange={(e) => update('description', e.target.value)}
                  className={inputClass + ' resize-none'} />
              </div>
              <div>
                <label className={labelClass}>Requirements</label>
                <textarea rows={4} placeholder="List required skills, experience, and qualifications (one per line)..."
                  value={form.requirements} onChange={(e) => update('requirements', e.target.value)}
                  className={inputClass + ' resize-none'} />
              </div>
              <div>
                <label className={labelClass}>Benefits</label>
                <textarea rows={3} placeholder="e.g. Unlimited PTO, Remote work, $5k learning budget..."
                  value={form.benefits} onChange={(e) => update('benefits', e.target.value)}
                  className={inputClass + ' resize-none'} />
              </div>
              <div>
                <label className={labelClass}>Tags / Skills</label>
                <input type="text" placeholder="e.g. React, TypeScript, AWS (comma-separated)"
                  value={form.tags} onChange={(e) => update('tags', e.target.value)} className={inputClass} />
              </div>
            </div>
          )}

          {/* Step 3 - Review */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 mb-5">Review Your Listing</h2>
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 px-5 py-3 border-b border-gray-200">
                  <span className="text-sm font-semibold text-gray-700">Job Preview</span>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { label: 'Title',    value: form.title     || '—' },
                    { label: 'Company',  value: form.company   || '—' },
                    { label: 'Location', value: form.location  || '—' },
                    { label: 'Type',     value: form.type               },
                    { label: 'Category', value: form.category           },
                    { label: 'Remote',   value: form.remote ? 'Yes' : 'No' },
                    { label: 'Salary',   value: form.salaryMin && form.salaryMax ? `$${Number(form.salaryMin).toLocaleString()} – $${Number(form.salaryMax).toLocaleString()}` : '—' },
                    { label: 'Tags',     value: form.tags || '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-gray-500 font-medium">{label}</span>
                      <span className="text-gray-900 font-semibold text-right ml-4">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              {form.description && (
                <div className="border border-gray-200 rounded-xl p-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</p>
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">{form.description}</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-gray-100">
            <button
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={step === 0 && (!form.title || !form.company)}
                className="px-6 py-2.5 text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="px-6 py-2.5 text-sm font-semibold bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors"
              >
                Post Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
