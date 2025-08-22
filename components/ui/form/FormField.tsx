import React from 'react'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import FormErrorMessage from "@/components/FormErrorMessage"
import { cn } from "@/lib/utils"

interface FormFieldProps {
  id: string
  name: string
  label: string
  type?: string
  required?: boolean
  disabled?: boolean
  placeholder?: string
  pattern?: string
  error?: string
  className?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const FormField = React.memo(({
  id,
  name,
  label,
  type = "text",
  required = false,
  disabled = false,
  placeholder,
  pattern,
  error,
  className,
  value,
  onChange
}: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <Label 
        htmlFor={id} 
        className="text-foreground font-medium text-base block mb-2"
      >
        {label} {required && <span className="text-red-400">*</span>}
      </Label>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        pattern={pattern}
        value={value}
        onChange={onChange}
        className={cn(
          "w-full bg-white border-2 border-border text-foreground focus:border-primary focus:ring-primary",
          "placeholder:text-muted-foreground h-12 text-base transition-all duration-200 shadow-sm",
          "hover:border-primary/60 focus:ring-2 focus:ring-primary/20 hover:shadow-md",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "",
          className
        )}
      />
      {error && (
        <FormErrorMessage
          message={error}
          type="error"
        />
      )}
    </div>
  )
})

FormField.displayName = 'FormField' 