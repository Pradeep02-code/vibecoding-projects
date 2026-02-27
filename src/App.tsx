import { useState, useRef } from 'react'
import confetti from 'canvas-confetti'
import './index.css'

type AnimationType = 'confetti' | 'party-popper' | 'glowing-burst'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [showGlowingBurst, setShowGlowingBurst] = useState(false)
  const animationCleanups = useRef<Array<() => void>>([])

  // Clear any ongoing animations
  const clearAnimations = () => {
    // Clear confetti and party poppers
    confetti.reset()
    // Clear glowing burst
    setShowGlowingBurst(false)
    // Run any registered cleanups
    animationCleanups.current.forEach(cleanup => cleanup())
    animationCleanups.current = []
  }

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4285F4', '#DB4437', '#F4B400', '#0F9D58']
    })
  }

  const triggerPartyPopper = () => {
    const end = Date.now() + 1.5 * 1000 // 1.5 seconds default

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4285F4', '#DB4437']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#F4B400', '#0F9D58']
      })

      if (Date.now() < end) {
        const id = requestAnimationFrame(frame)
        animationCleanups.current.push(() => cancelAnimationFrame(id))
      }
    }
    frame()
  }

  const triggerGlowingBurst = () => {
    setShowGlowingBurst(true)
    const timeoutMsg = setTimeout(() => setShowGlowingBurst(false), 1000)
    animationCleanups.current.push(() => clearTimeout(timeoutMsg))
  }

  const handleGreet = () => {
    if (!name.trim()) return

    // Display greeting
    setGreeting(`Hello ${name}!`)

    // Handle animations
    clearAnimations()

    const animations: AnimationType[] = ['confetti', 'party-popper', 'glowing-burst']
    // Pick 2 distinct animations randomly
    const shuffled = [...animations].sort(() => 0.5 - Math.random())
    const selectedAnimations = shuffled.slice(0, 2)

    selectedAnimations.forEach(anim => {
      if (anim === 'confetti') triggerConfetti()
      if (anim === 'party-popper') triggerPartyPopper()
      if (anim === 'glowing-burst') triggerGlowingBurst()
    })
  }

  return (
    <>
      <div className="greeting-container">
        <div className="input-group">
          <label htmlFor="name-input" className="input-label">
            Enter Your Name
          </label>
          <input
            id="name-input"
            type="text"
            className="name-input"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          />
        </div>

        <button className="greet-button" onClick={handleGreet}>
          Greet
        </button>

        {greeting && (
          <div className="greeting-message" key={Date.now()}>
            {greeting}
          </div>
        )}
      </div>

      {showGlowingBurst && (
        <div className="glowing-burst-container">
          <div className="glowing-burst" />
        </div>
      )}
    </>
  )
}

export default App
