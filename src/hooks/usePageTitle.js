import { useEffect } from 'react'

export const usePageTitle = (title) => {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title ? `${title} | ControlZ Studios` : 'ControlZ Studios'
    
    return () => {
      document.title = previousTitle
    }
  }, [title])
}