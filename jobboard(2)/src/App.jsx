import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Companies from './pages/Companies'
import PostJob from './pages/PostJob'
import SavedJobs from './pages/SavedJobs'
import Login from './pages/Login'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('jobnest_auth') === 'true') {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = () => setIsLoggedIn(true)

  const handleLogout = () => {
    sessionStorage.removeItem('jobnest_auth')
    sessionStorage.removeItem('jobnest_user')
    setIsLoggedIn(false)
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/saved" element={<SavedJobs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
