import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin, FaYoutube, FaChevronDown, FaFilePdf } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { greetings, profile } from '../data.js'
import { buildGmailUrl } from '../utils/contactLinks.js'
import { useShouldLoad3D } from '../hooks/useShouldLoad3D.js'
import AvatarFallback, { AvatarSkeleton } from './AvatarFallback.jsx'
import './Hero.css'

const AvatarModel = lazy(() => import('./AvatarModel.jsx'))

function Hero() {
  const [index, setIndex] = useState(0)
  const [show3D, setShow3D] = useState(false)
  const lastTapRef = useRef(0)
  const shouldLoad3D = useShouldLoad3D()

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  const handleScrollDown = () => {
    const about = document.getElementById('about')
    if (about) about.scrollIntoView({ behavior: 'smooth' })
  }

  const handlePhotoActivate = (e) => {
    if (e.detail === 0) {
      setShow3D(true)
      return
    }

    const now = Date.now()
    if (now - lastTapRef.current < 350 || e.detail >= 2) {
      lastTapRef.current = 0
      setShow3D(true)
    } else {
      lastTapRef.current = now
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <div className="hero__photo">
          {show3D && shouldLoad3D ? (
            <div className="avatar__stage">
              <Suspense
                fallback={
                  <div className="avatar">
                    <AvatarSkeleton />
                  </div>
                }
              >
                <AvatarModel placeholder={<AvatarFallback />} />
              </Suspense>
              <button
                type="button"
                className="avatar__toggle"
                onClick={() => setShow3D(false)}
                aria-label="Switch back to photo"
              >
                View photo
              </button>
            </div>
          ) : shouldLoad3D ? (
            <button
              type="button"
              className="avatar avatar__trigger"
              onClick={handlePhotoActivate}
              aria-label={`Double-tap to view interactive 3D avatar of ${profile.firstName} ${profile.lastName}`}
            >
              <AvatarFallback />
              <span className="avatar__hint" aria-hidden="true">
                Double-tap for 3D
              </span>
            </button>
          ) : (
            <div className="avatar">
              <AvatarFallback />
            </div>
          )}
        </div>

        <div className="hero__text">
          <div className="hero__greeting">
            {greetings.map((greeting, i) => (
              <span
                key={greeting}
                className={`hero__greeting-text ${i === index ? 'hero__greeting-text--active' : ''}`}
                aria-hidden={i !== index}
              >
                {greeting}
              </span>
            ))}
          </div>

          <h1 className="hero__name">
            <span className="hero__name-line">{profile.firstName}</span>
            <span className="hero__name-line hero__name-line--accent">{profile.lastName}</span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a
              href={profile.resume}
              className="hero__cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFilePdf aria-hidden="true" />
              VIEW RESUME
            </a>
            <div className="hero__socials">
              <a
                href={profile.github}
                className="hero__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={profile.linkedIn}
                className="hero__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              {profile.youtube && (
                <a
                  href={profile.youtube}
                  className="hero__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube channel"
                >
                  <FaYoutube />
                </a>
              )}
              <a
                href={buildGmailUrl({ subject: "Hi Edward — Let's connect" })}
                className="hero__social-link"
                aria-label="Email"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MdEmail />
              </a>
            </div>
          </div>
        </div>
      </div>

      <button
        className="hero__scroll"
        type="button"
        aria-label="Scroll down"
        onClick={handleScrollDown}
      >
        <FaChevronDown className="hero__scroll-icon" />
      </button>
    </section>
  )
}

export default Hero
