import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Awareness from './pages/Awareness'
import Policies from './pages/Policies'

// These two pull in the chart and map libraries, so they load on demand.
const Calculator = lazy(() => import('./pages/Calculator'))
const Dashboard = lazy(() => import('./pages/Dashboard'))

function ScrollTop() {
  const { pathname } = useLocation()
  // Braces matter: scrollTo returns a promise in newer Chrome, and React would call it as a cleanup.
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollTop />
      <Navbar />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-16 pt-6 sm:px-6 print:max-w-none print:p-0">
        <Suspense fallback={<p role="status" className="py-24 text-center text-slate-600">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/community" element={<Navigate to="/dashboard?tab=community" replace />} />
            <Route path="/awareness" element={<Awareness />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-600 print:hidden">
        RainReserve · B.E. project · Estimates are indicative; confirm design with a licensed engineer before construction.
      </footer>
    </div>
  )
}
