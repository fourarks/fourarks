import React from "react"

interface FormFieldProps {
  label:        string
  error?:       string
  required?:    boolean
  helper?:      string
  children:     React.ReactNode
}

export function FormField({ label, error, required, helper, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full text-left">
      <label className="text-[13px] font-medium text-dark/70 flex items-center">
        {label}
        {required && <span className="text-[#FF4D1F] ml-1">*</span>}
      </label>
      {children}
      {helper && !error && (
        <p className="text-xs text-dark/45 leading-relaxed">{helper}</p>
      )}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
          <span className="text-sm">⚠</span> {error}
        </p>
      )}
    </div>
  )
}
