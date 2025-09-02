import { useState, useEffect } from 'react'
import Header from './sections/Header'
import LoadingSpinner from './ui/LoadingSpinner'

const Layout = ({ children }) => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {children}
      </main>
    </div>
  )
}

export default Layout