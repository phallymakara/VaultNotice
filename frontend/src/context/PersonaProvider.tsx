import React, { useState, useEffect } from "react"
import { UserPersona } from "@/types/api"
import { apiClient } from "@/services/apiClient"
import { DEFAULT_PERSONAS } from "@/constants/personas"
import { PersonaContext } from "./PersonaContext"

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [activePersona, setActivePersonaState] = useState<UserPersona>(DEFAULT_PERSONAS[0])

  const setActivePersona = (persona: UserPersona) => {
    setActivePersonaState(persona)
    apiClient.setCurrentUser(persona.id)
  }

  useEffect(() => {
    apiClient.setCurrentUser(activePersona.id)
  }, [activePersona])

  return (
    <PersonaContext.Provider
      value={{
        activePersona,
        setActivePersona,
        personas: DEFAULT_PERSONAS,
      }}
    >
      {children}
    </PersonaContext.Provider>
  )
}
