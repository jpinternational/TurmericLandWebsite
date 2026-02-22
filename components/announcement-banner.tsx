"use client"
import React, { useEffect, useState, createContext, useContext } from 'react'
import { motion } from 'motion/react'
import { supabase } from '@/lib/supabaseClient'

type Announcement = {
  id: string
  content: string
  from_date: string
  to_date: string
  display_duration_minutes: number
  is_closable: boolean
  is_active: boolean
}

type AnnouncementContextType = {
  isVisible: boolean
  announcement: Announcement | null
  setIsVisible: (visible: boolean) => void
}

const AnnouncementContext = createContext<AnnouncementContextType>({
  isVisible: false,
  announcement: null,
  setIsVisible: () => { }
})

export const useAnnouncement = () => useContext(AnnouncementContext)

// Provider component to wrap the entire page
export function AnnouncementProvider({ children }: { children: React.ReactNode }) {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)

  useEffect(() => {
    const fetchActiveAnnouncement = async () => {
      try {
        const now = new Date().toISOString()

        // First, try to get any active announcement (for debugging)
        const { data: allData, error: allError } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(5)

        if (allError) {
          console.error('Error fetching announcements:', allError)
        } else if (allData && allData.length > 0) {
          console.log('Found active announcements:', allData.length)
          console.log('Current time:', now)
          allData.forEach((ann, idx) => {
            console.log(`Announcement ${idx + 1}:`, {
              id: ann.id,
              from_date: ann.from_date,
              to_date: ann.to_date,
              isInRange: new Date(ann.from_date) <= new Date(now) && new Date(ann.to_date) >= new Date(now)
            })
          })
        }

        // Now get the one that matches date range
        const { data, error } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_active', true)
          .lte('from_date', now)
          .gte('to_date', now)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle()

        if (error) {
          console.error('Error fetching announcement:', error)
          return
        }

        if (data) {
          console.log('Active announcement found:', data)
          // Always show announcement on page load, even if previously closed
          console.log('Setting announcement as visible')
          setAnnouncement(data)
          setIsVisible(true)
          setIsClosed(false) // Reset closed state on page load

          // Auto-hide after display duration
          if (data.display_duration_minutes > 0) {
            const durationMs = data.display_duration_minutes * 60 * 1000
            console.log(`Will auto-hide after ${data.display_duration_minutes} minutes`)
            const timer = setTimeout(() => {
              console.log('Auto-hiding announcement')
              setIsVisible(false)
            }, durationMs)
            return () => clearTimeout(timer)
          }
        } else {
          console.log('No announcement found matching date range')
          // No active announcement found
          setAnnouncement(null)
          setIsVisible(false)
        }
      } catch (err) {
        console.error('Unexpected error:', err)
        setAnnouncement(null)
        setIsVisible(false)
      }
    }

    fetchActiveAnnouncement()
  }, [])

  const handleSetVisible = React.useCallback((visible: boolean) => {
    setIsVisible(visible)
    if (!visible && announcement) {
      // Save closed announcement ID to localStorage
      const closedAnnouncements = localStorage.getItem('closedAnnouncements') || '[]'
      const closedIds = JSON.parse(closedAnnouncements)
      if (!closedIds.includes(announcement.id)) {
        closedIds.push(announcement.id)
        localStorage.setItem('closedAnnouncements', JSON.stringify(closedIds))
      }
    }
  }, [announcement])

  const showAnnouncement = announcement && isVisible && !isClosed

  // Update context value whenever state changes
  const contextValue = React.useMemo(() => ({
    isVisible: !!showAnnouncement,
    announcement: showAnnouncement ? announcement : null,
    setIsVisible: handleSetVisible
  }), [showAnnouncement, announcement, handleSetVisible])

  return (
    <AnnouncementContext.Provider value={contextValue}>
      <AnnouncementBanner />
      {children}
    </AnnouncementContext.Provider>
  )
}

// Banner component that displays the announcement
export function AnnouncementBanner() {
  const { isVisible, announcement, setIsVisible } = useAnnouncement()

  const handleClose = () => {
    setIsVisible(false)
  }

  if (!announcement || !isVisible) {
    return null
  }

  return (
    <motion.div
      data-announcement-banner
      className="fixed top-0 left-0 right-0 w-full z-[55]"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="bg-gradient-to-r from-[#442D00] to-[#AA7100] text-white py-3 px-4 relative">
        <div className="flex items-center justify-center w-full px-8">
          <p className="text-sm md:text-base font-medium text-center">
            {announcement.content}
          </p>
          {announcement.is_closable && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={handleClose}
              className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer hover:opacity-70 transition-opacity"
              aria-label="Close announcement"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6l-12 12" />
                <path d="M6 6l12 12" />
              </svg>
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

