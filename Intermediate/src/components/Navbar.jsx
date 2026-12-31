import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import BrandMark from './BrandMark'
import ScrollProgress from './ScrollProgress'
import { useCart } from '../context/CartContext'

const LEFT_LINKS = [
  { label: 'Collection', to: '/shop' },
  { label: 'Philosophy', to: '/#philosophy' },
  { label: 'Ingredients', to: '/#ingredients' },
]

const RIGHT_LINKS = [
  { label: 'Routine', to: '/#routine' },
  { label: 'Cart', to: '/cart' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const { count, setIsDrawerOpen, cartPulse } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  const handleAnchor = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault()
      const id = to.slice(2)
      setMobileOpen(false)
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchValue.trim()
    setSearchOpen(false)
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop')
  }

  return (
    <>
      {/* Subtle luxury top ribbon */}
      <div className="bg-forest text-ivory/90 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-center py-2.5 px-4">
        Complimentary shipping on demo orders over ₹1,499 · 10% Ritual Savings above ₹1,999
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-luxury ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-beige-dark/80 shadow-soft'
            : 'bg-ivory/92 backdrop-blur-sm border-b border-beige-dark/45'
        }`}
      >
        <div className="container-editorial h-[68px] flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 text-charcoal hover:text-forest transition-colors"
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          {/* Left navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10 flex-1" aria-label="Primary">
            {LEFT_LINKS.map((link) => {
              const active = link.to === location.pathname
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  data-active={active}
                  onClick={(e) => handleAnchor(e, link.to)}
                  className={`nav-link-editorial text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                    active ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Centered brand logo */}
          <Link
            to="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm py-0.5"
            aria-label="AURELLE Home"
          >
            <BrandMark size={scrolled ? 'sm' : 'md'} />
          </Link>

          {/* Right navigation + utilities */}
          <div className="flex items-center justify-end gap-4 sm:gap-7 flex-1">
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Secondary">
              {RIGHT_LINKS.map((link) => {
                const active = location.pathname === link.to
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    data-active={active}
                    onClick={(e) => handleAnchor(e, link.to)}
                    className={`nav-link-editorial text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                      active ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search products"
                className="p-2 text-charcoal/80 hover:text-forest transition-colors"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.35} />
              </button>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-label={`Open shopping bag (${count} items)`}
                className={`relative flex items-center gap-1.5 p-2 text-charcoal/90 hover:text-forest transition-colors ${
                  cartPulse ? 'animate-cart-pulse' : ''
                }`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.35} />
                <span
                  className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-forest px-1 text-[10px] font-medium leading-none text-ivory transition-transform duration-300 ${
                    cartPulse ? 'animate-add-ripple scale-110' : ''
                  }`}
                >
                  {count}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Expanding search bar */}
        {searchOpen && (
          <div className="border-t border-beige-dark/60 bg-ivory animate-fade-in">
            <form
              onSubmit={handleSearchSubmit}
              className="container-editorial py-4 flex items-center gap-4"
            >
              <Search className="h-4 w-4 text-charcoal-subtle shrink-0" strokeWidth={1.4} />
              <input
                type="text"
                autoFocus
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search cleansers, serums, ceramides, SPF..."
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal-subtle/70 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest hover:text-gold-dark shrink-0"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-charcoal-subtle hover:text-forest"
              >
                <X className="h-4 w-4" strokeWidth={1.4} />
              </button>
            </form>
          </div>
        )}
        {/* Subtle scroll progress hairline */}
        <ScrollProgress />
      </header>

      {/* Mobile navigation overlay drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-forest-dark/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative h-full w-[86%] max-w-sm bg-ivory px-7 py-8 flex flex-col justify-between shadow-drawer animate-fade-in">
            <div>
              <div className="flex items-center justify-between border-b border-beige-dark pb-6">
                <BrandMark size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 text-charcoal hover:text-forest"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <nav className="mt-10 flex flex-col space-y-6">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop Collection', to: '/shop' },
                  { label: 'Our Philosophy', to: '/#philosophy' },
                  { label: 'Ingredient Journal', to: '/#ingredients' },
                  { label: 'Build Your Routine', to: '/#routine' },
                  { label: `Shopping Bag (${count})`, to: '/cart' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleAnchor(e, item.to)}
                    className="font-serif text-3xl font-light text-forest hover:text-gold-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="border-t border-beige-dark pt-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal-subtle">
                Science Meets Your Skin.
              </p>
              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                Explore Collection
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
