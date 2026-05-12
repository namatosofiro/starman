import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'starman_bookmarks'

export interface Bookmark {
  id: string
  type: 'protocol' | 'drug' | 'scale' | 'procedure' | 'term'
  title: string
  sectionId?: string
  timestamp: number
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  }, [bookmarks])

  const addBookmark = useCallback((bookmark: Omit<Bookmark, 'timestamp'>) => {
    setBookmarks((prev) => {
      if (prev.find((b) => b.id === bookmark.id)) return prev
      return [...prev, { ...bookmark, timestamp: Date.now() }]
    })
  }, [])

  const removeBookmark = useCallback((id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  )

  const toggleBookmark = useCallback(
    (bookmark: Omit<Bookmark, 'timestamp'>) => {
      if (isBookmarked(bookmark.id)) {
        removeBookmark(bookmark.id)
      } else {
        addBookmark(bookmark)
      }
    },
    [isBookmarked, addBookmark, removeBookmark]
  )

  return { bookmarks, addBookmark, removeBookmark, isBookmarked, toggleBookmark }
}
