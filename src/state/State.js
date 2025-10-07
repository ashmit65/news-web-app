import React, { createContext, useContext, useState } from 'react'

const StateContext = createContext()

export function StateProvider({ children }) {
  const [language, setLanguage] = useState('hi')
  const [search, setSearch] = useState('')

  return (
    <StateContext.Provider value={{ language, setLanguage, search, setSearch }}>
      {children}
    </StateContext.Provider>
  )
}

export function useStateContext() {
  return useContext(StateContext)
}
