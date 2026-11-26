import { createContext, useContext } from "react"
import { UserPersona } from "@/types/api"

export interface PersonaContextType {
  activePersona: UserPersona
  setActivePersona: (persona: UserPersona) => void
  personas: UserPersona[]
}

export const PersonaContext = createContext<PersonaContextType | undefined>(undefined)

export function usePersona(): PersonaContextType {
  const context = useContext(PersonaContext)
  if (!context) {
    throw new Error("usePersona must be used within a PersonaProvider")
  }
  return context
}
