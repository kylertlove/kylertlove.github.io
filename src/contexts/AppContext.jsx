import { createContext, useContext } from 'react'
import { resume } from '../data/resume'
import { projects } from '../data/projects'

const AppContext = createContext()

export function AppProvider({ children }) {
  return (
    <AppContext.Provider value={{ resume, projects }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
