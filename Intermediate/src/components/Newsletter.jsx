import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import MagneticButton from './MagneticButton'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Newsletter() {
  const { ref, visible } = useReveal()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }
    if (!EMAIL_RE.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@example.com).')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section ref={ref} className="bg-beige/55 py-20 sm:py-28">
      <div className="container-editorial">
        <div
          className={`mx-auto max-w-3xl text-center reveal ${visible ? 'is-visible' : ''}`}
        >
          <div className="eyebrow justify-center mb-5">The Correspondence</div>
          <h2 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] font-light leading-[1.08] text-forest">
            Notes on Formulation, <span className="italic">Season by Season</span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-charcoal-muted font-light max-w-xl mx-auto">
            Receive occasional dispatches covering ingredient essays, quiet routine guidance, and
            new studio editions. No noise, ever.
          </p>

          {submitted ? (
            <div className="mt-10 inline-flex items-center gap-3 border border-forest/30 bg-ivory px-7 py-5 text-left animate-fade-in">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-ivory shrink-0">
                <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest">
                  You’re on the list (demo)
                </p>
                <p className="text-xs text-charcoal-subtle mt-0.5">
                  Thank you for joining the Aurelle Correspondence. No emails will actually be sent.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-10 mx-auto max-w-lg"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  aria-invalid={Boolean(error)}
                  className={`flex-1 bg-ivory border px-5 py-4 text-sm text-charcoal placeholder:text-charcoal-subtle/75 focus:outline-none transition-colors ${
                    error ? 'border-red-700/70' : 'border-beige-dark focus:border-forest'
                  }`}
                />
                <MagneticButton className="w-full sm:w-auto shrink-0" strength={0.18} maxOffset={5}>
                  <button
                    type="submit"
                    data-cursor="cta"
                    className="btn-primary w-full sm:w-auto shrink-0 px-9 group"
                  >
                    <span>Subscribe</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </button>
                </MagneticButton>
              </div>
              {error && (
                <p className="mt-2.5 text-left text-xs text-red-800/90" role="alert">
                  {error}
                </p>
              )}
              <p className="mt-3 text-[11px] text-charcoal-subtle">
                Demonstration form only — no personal data is transmitted or stored.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
