import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

export const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'rounded': [
        'rounded-card',
        'rounded-media',
        { 'rounded-t': ['card', 'media'] },
        { 'rounded-r': ['card', 'media'] },
        { 'rounded-b': ['card', 'media'] },
        { 'rounded-l': ['card', 'media'] },
        { 'rounded-tl': ['card', 'media'] },
        { 'rounded-tr': ['card', 'media'] },
        { 'rounded-br': ['card', 'media'] },
        { 'rounded-bl': ['card', 'media'] },
      ],
      'font-size': [
        'text-section-title',
        'text-section-title-lg',
        'text-subsection-title',
        'text-subsection-title-lg',
        'text-card-title',
        'text-card-subtitle',
        'text-paragraph-1',
        'text-paragraph-2',
      ],
      'w': ['w-content-column', 'w-card-media'],
      'max-w': ['max-w-logo'],
      'max-h': ['max-h-logo'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
