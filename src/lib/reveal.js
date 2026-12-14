// Lightweight CSS-driven scroll reveal using a single IntersectionObserver per
// scope, avoiding dozens of GSAP ScrollTriggers and SplitText DOM wrappers.
export function observeReveals(scope) {
  if (!scope) return () => {}
  const groups = [...scope.querySelectorAll('[data-group]')]
  if (!groups.length) return () => {}

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || typeof IntersectionObserver === 'undefined') {
    groups.forEach((el) => el.setAttribute('data-shown', 'true'))
    return () => {}
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-shown', 'true')
          io.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  )

  groups.forEach((el) => io.observe(el))
  return () => io.disconnect()
}
