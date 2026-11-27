import React, { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import DoorsSection from './components/DoorsSection'
import DoorDetailPage from './components/DoorDetailPage'
import ResumeHubSection from './components/ResumeHubSection'
import StoryAndCreatorSection from './components/StoryAndCreatorSection'
import ContactAndFooter from './components/ContactAndFooter'
import VisitingCardModal from './components/VisitingCardModal'
import ResumeModal from './components/ResumeModal'
import { profileData } from './data/portfolioData'

function getDoorFromHash() {
  const hash = window.location.hash
  if (hash.startsWith('#door/')) {
    const slug = hash.replace('#door/', '')
    if (profileData.doors.some((d) => d.id === slug)) {
      return slug
    }
  }
  return null
}

export default function App() {
  const [activeDoorId, setActiveDoorId] = useState(getDoorFromHash)
  const [visitingCardOpen, setVisitingCardOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const handleHashChange = () => {
      setActiveDoorId(getDoorFromHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const scrollToId = (elementId) => {
    setTimeout(() => {
      const el = document.getElementById(elementId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 80)
  }

  const handleSelectHome = () => {
    setActiveDoorId(null)
    window.history.replaceState(null, '', '#home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectDoor = (doorId) => {
    setActiveDoorId(doorId)
    window.location.hash = `door/${doorId}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToDoors = () => {
    setActiveDoorId(null)
    window.history.replaceState(null, '', '#doors')
    scrollToId('doors')
  }

  const handleNavigateSection = (sectionId) => {
    if (activeDoorId && sectionId !== 'contact') {
      setActiveDoorId(null)
      window.history.replaceState(null, '', `#${sectionId}`)
      scrollToId(sectionId)
      return
    }
    scrollToId(sectionId)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#111113]">
        <Navbar
          activeDoorId={activeDoorId}
          onSelectHome={handleSelectHome}
          onSelectDoor={handleSelectDoor}
          onNavigateSection={handleNavigateSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeDoorId ? (
              <DoorDetailPage
                key={activeDoorId}
                doorId={activeDoorId}
                onBackToDoors={handleBackToDoors}
                onSelectDoor={handleSelectDoor}
              />
            ) : (
              <div key="home-view">
                <HeroSection
                  onExploreDoors={() => scrollToId('doors')}
                  onNavigateContact={() => scrollToId('contact')}
                  onOpenVisitingCard={() => setVisitingCardOpen(true)}
                  onOpenResume={() => setResumeOpen(true)}
                />

                <DoorsSection onEnterDoor={handleSelectDoor} />

                <ResumeHubSection onOpenResume={() => setResumeOpen(true)} />

                <StoryAndCreatorSection />
              </div>
            )}
          </AnimatePresence>
        </main>

        <ContactAndFooter
          onSelectHome={handleSelectHome}
          onSelectDoor={handleSelectDoor}
          onNavigateSection={handleNavigateSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <VisitingCardModal
          isOpen={visitingCardOpen}
          onClose={() => setVisitingCardOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
