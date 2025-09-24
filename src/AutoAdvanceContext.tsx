// AutoAdvanceContext.tsx
import {
    createContext,
    useContext,
    useRef,
    useCallback,
    useEffect,
  } from "react"

  import type { ReactNode } from "react"
  
  type FieldRef = HTMLInputElement | null
  
  interface AutoAdvanceContextValue {
    advance: (name: string) => void
  }
  
  const AutoAdvanceContext = createContext<AutoAdvanceContextValue | undefined>(
    undefined
  )
  
  export const AutoAdvanceProvider = ({ children }: { children: ReactNode }) => {
    const formRef = useRef<HTMLFormElement | null>(null)
    const fieldsRef = useRef<Map<string, FieldRef>>(new Map())
  
    useEffect(() => {
        if (formRef.current) {
            const inputs = formRef.current.querySelectorAll<HTMLInputElement>(
              "input[name]"
            )
            inputs.forEach((input) => {
              fieldsRef.current.set(input.name, input)
            })
          }
      }, [])
  
    const advance = useCallback((name: string) => {
      const keys = Array.from(fieldsRef.current.keys())
      console.log("Current fields:", keys)
      const index = keys.indexOf(name)
      console.log(`Advancing from field "${name}" at index ${index}`)
      if (index >= 0 && index < keys.length - 1) {
        const nextName = keys[index + 1]
        const nextRef = fieldsRef.current.get(nextName)
        nextRef?.focus()
      }
    }, [])
  
    return (
      <AutoAdvanceContext.Provider value={{advance}}>
        <form ref={formRef}>{children}</form>
      </AutoAdvanceContext.Provider>
    )
  }
  
  export const useAutoAdvance = () => {
    const ctx = useContext(AutoAdvanceContext)
    if (!ctx) throw new Error("useAutoAdvance must be used within AutoAdvanceProvider")
    return ctx
  }
  