import { useEffect, useState } from 'react'
import { CATEGORY_BY_ID } from '../data/menu'

export const ROUTES = {
  home: '#/',
  categories: '#/carta',
  about: '#/nosotros',
  how: '#/como-pedir',
}

export function categoryHref(categoryId) {
  return `#/carta/${categoryId}`
}

/**
 * Lightweight hash router. Each screen is a "window": home, category index,
 * one category, about and how-to-order. Hash routing keeps the phone's back
 * button and deep links working without adding a router dependency.
 */
export function parseHash(hash = '') {
  const value = String(hash).replace(/^#/, '')
  const clean = value.replace(/^\/+/, '').replace(/\/+$/, '')

  if (!clean || clean === 'inicio') return { name: 'home', key: 'home' }
  if (clean === 'carta' || clean === 'menu') return { name: 'categories', key: 'categories' }

  if (clean.startsWith('carta/')) {
    const categoryId = clean.slice('carta/'.length)
    if (CATEGORY_BY_ID[categoryId]) {
      return { name: 'category', categoryId, key: `category:${categoryId}` }
    }
    return { name: 'categories', key: 'categories' }
  }

  // Compatibility with links from the previous single-page version.
  if (clean.startsWith('cat-')) {
    const categoryId = clean.slice('cat-'.length)
    if (CATEGORY_BY_ID[categoryId]) {
      return { name: 'category', categoryId, key: `category:${categoryId}` }
    }
    return { name: 'categories', key: 'categories' }
  }

  if (clean === 'nosotros') return { name: 'about', key: 'about' }
  if (clean === 'como-pedir') return { name: 'how', key: 'how' }

  return { name: 'home', key: 'home' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    parseHash(typeof window === 'undefined' ? '' : window.location.hash),
  )

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}
