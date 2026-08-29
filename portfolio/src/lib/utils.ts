import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

export const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'rounded': [
        'card-shell',
        'rounded-default',
        'rounded-medium',
        { 'rounded-t': ['default', 'medium'] },
        { 'rounded-r': ['default', 'medium'] },
        { 'rounded-b': ['default', 'medium'] },
        { 'rounded-l': ['default', 'medium'] },
        { 'rounded-tl': ['default', 'medium'] },
        { 'rounded-tr': ['default', 'medium'] },
        { 'rounded-br': ['default', 'medium'] },
        { 'rounded-bl': ['default', 'medium'] },
      ],
      'font-size': [
        'trailing-icon',
        'text-section-title',
        'text-section-title-lg',
        'text-subsection-title',
        'text-subsection-title-lg',
        'text-card-title',
        'text-card-subtitle',
        'text-paragraph-1',
        'text-paragraph-2',
        'text-stat-number',
        'text-stat-number-lg',
        'text-stat-label',
        'text-stat-label-lg',
      ],
      'w': ['w-content-column', 'w-card-media'],
      'max-w': ['max-w-logo', 'max-w-page-frame'],
      'max-h': ['max-h-logo'],
      'shadow': ['shadow-card-glow'],
      'gap': ['gap-section-gap', 'gap-section-gap-mobile'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
