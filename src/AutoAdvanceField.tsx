// AutoAdvanceField.tsx
import React, { useRef } from "react"
import { useAutoAdvance } from "./AutoAdvanceContext"
import type { UseFormRegisterReturn } from "react-hook-form"

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string
  register: UseFormRegisterReturn
  validate?: (value: string) => boolean
}

export const AutoAdvanceField = ({ name, register, validate, ...rest }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const { advance } = useAutoAdvance()

  // Save ref in provider

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // ✅ run any user-supplied onInput (from ...rest)
    if (rest.onInput) {
        // TS safe cast, since onInput in rest could be generic
        (rest.onInput as React.FormEventHandler<HTMLInputElement>)(e)
    }
    if (validate?.(e.target.value)) {
      advance(name)
    }
    // Call RHF's onChange so it updates state
    register.onChange(e)
  }

  return (
    <input
      {...rest}
      {...register}
      ref={(el) => {
        inputRef.current = el
        if (typeof register.ref === "function") {
          register.ref(el)
        } else {
          (register.ref as React.MutableRefObject<HTMLInputElement | null>).current = el
        }
      }}
      onInput={handleInput}
    />
  )
}
