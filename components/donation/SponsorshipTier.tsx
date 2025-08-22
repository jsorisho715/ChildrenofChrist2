import React from 'react'
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface SponsorshipTierProps {
  id: string
  name: string
  value: string
  label: string
  description: string
  selected: boolean
  disabled?: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const SponsorshipTier = React.memo(({
  id,
  name,
  value,
  label,
  description,
  selected,
  disabled = false,
  onChange
}: SponsorshipTierProps) => {
  return (
    <div 
      className={cn(
        "flex items-start space-x-3 p-4 rounded-lg border border-border",
        "hover:bg-muted/50 transition-colors bg-card",
        "cursor-pointer select-none",
        selected && "ring-2 ring-ring bg-accent/10 shadow-lg"
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        id={id}
        disabled={disabled}
        checked={selected}
        onChange={onChange}
        className={cn(
          "h-6 w-6 border-2 border-primary focus:ring-2 focus:ring-ring",
          "transition-all accent-primary hover:scale-110 bg-background",
          "checked:bg-primary checked:border-primary",
          "checked:shadow-primary/50 checked:shadow-lg",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      />
      <div className="flex-1">
        <Label 
          htmlFor={id} 
          className="font-semibold text-foreground cursor-pointer text-base block"
        >
          {label}
        </Label>
        <p className="text-sm text-muted-foreground mt-1">
          {description}
        </p>
      </div>
    </div>
  )
})

SponsorshipTier.displayName = 'SponsorshipTier' 