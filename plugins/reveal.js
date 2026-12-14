import Vue from 'vue'
import { prefersReducedMotion } from '@/utils/dom'

// v-reveal: plays an entrance animation the first time an element scrolls into view.
//   v-reveal            -> the element itself rises in
//   v-reveal.stagger    -> its direct children rise in one after the other
//   v-reveal="fn"       -> also calls fn() once, when revealed (e.g. to start a counter)
// State lives in data attributes (data-reveal / data-in) rather than classes, so Vue's own
// class bindings can never wipe it. The CSS lives in pages/index.vue.
let observer = null
const callbacks = new WeakMap()

function reveal(el) {
  el.setAttribute('data-in', '')
  const callback = callbacks.get(el)
  if (callback) {
    callbacks.delete(el)
    callback()
  }
}

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          observer.unobserve(entry.target)
          reveal(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
  }
  return observer
}

Vue.directive('reveal', {
  inserted(el, binding) {
    el.setAttribute('data-reveal', binding.modifiers.stagger ? 'stagger' : 'self')
    if (typeof binding.value === 'function') callbacks.set(el, binding.value)
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      reveal(el)
      return
    }
    getObserver().observe(el)
  },
  unbind(el) {
    if (observer) observer.unobserve(el)
    callbacks.delete(el)
  }
})
