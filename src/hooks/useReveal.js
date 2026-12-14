import { useEffect } from 'react'
import { observeReveals } from '../lib/reveal'

export function useReveal(scope) {
  useEffect(() => observeReveals(scope.current), [scope])
}
