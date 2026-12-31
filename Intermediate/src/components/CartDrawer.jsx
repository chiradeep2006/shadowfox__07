import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import MagneticButton from './MagneticButton'
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../utils/formatPrice'

export default function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingRemaining,
    discountRemaining,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useCart()

  const [mounted, setMounted] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    if (isDrawerOpen) {
      setMounted(true)
      setClosing(false)
    } else if (mounted) {
      setClosing(true)
      const timer = setTimeout(() => {
        setMounted(false)
        setClosing(false)
      }, 360)
      return () => clearTimeout(timer)
    }
  }, [isDrawerOpen, mounted])

  useEffect(() => {
    if (!mounted) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsDrawerOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mounted, setIsDrawerOpen])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className={`absolute inset-0 bg-forest-dark/45 backdrop-blur-[2px] ${
          closing ? 'animate-backdrop-out' : 'animate-fade-in'
        }`}
        onClick={() => setIsDrawerOpen(false)}
      />

      <aside
        className={`relative flex h-full w-full max-w-[440px] flex-col bg-ivory shadow-drawer ${
          closing ? 'animate-drawer-slide-out' : 'animate-drawer-slide'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-beige-dark px-7 py-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">Your Selection</p>
            <h2 className="font-serif text-2xl text-forest mt-0.5">
              Shopping Bag ({count})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-charcoal hover:text-forest transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Free shipping progress ribbon */}
        {items.length > 0 && (
          <div className="bg-beige/60 px-7 py-3.5 border-b border-beige-dark/80">
            <p className="text-[11px] text-charcoal-muted">
              {freeShippingRemaining === 0 ? (
                <span className="text-forest font-medium">
                  Complimentary shipping unlocked
                  {discount > 0
                    ? ` · ${formatINR(discount)} Ritual Savings applied`
                    : discountRemaining > 0
                    ? ` · Add ${formatINR(discountRemaining)} for 10% off`
                    : ''}.
                </span>
              ) : (
                <>
                  Add{' '}
                  <span className="font-medium text-forest">
                    {formatINR(freeShippingRemaining)}
                  </span>{' '}
                  more for complimentary shipping.
                </>
              )}
            </p>
            <div className="mt-2 h-[2px] w-full bg-beige-dark overflow-hidden">
              <div
                className="h-full bg-forest transition-all duration-500 ease-luxury"
                style={{
                  width: `${Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-beige-dark bg-beige-light text-forest/70 mb-5">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.25} />
              </div>
              <h3 className="font-serif text-2xl text-forest">Your bag is currently empty</h3>
              <p className="mt-2 text-sm text-charcoal-muted font-light max-w-xs">
                Discover thoughtfully formulated essentials crafted for calm morning and evening
                rituals.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsDrawerOpen(false)}
                className="btn-primary mt-8"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-beige-dark/80">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-beige-light border border-beige-dark/60"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={() => setIsDrawerOpen(false)}
                          className="font-serif text-lg leading-snug text-forest hover:text-forest-light truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-charcoal-subtle hover:text-forest transition-colors shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                        </button>
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal-subtle mt-0.5">
                        {item.category} · {item.volume}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-beige-dark bg-ivory">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-2.5 py-1.5 text-charcoal hover:text-forest"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium text-forest">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-2.5 py-1.5 text-charcoal hover:text-forest"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-serif text-lg text-forest">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-beige-dark bg-ivory px-7 py-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Subtotal</span>
                <span className="text-charcoal font-medium">{formatINR(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Discount (Ritual Savings)</span>
                <span className={`font-medium ${discount > 0 ? 'text-forest' : 'text-charcoal'}`}>
                  {discount > 0 ? `−${formatINR(discount)}` : formatINR(0)}
                </span>
              </div>
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Shipping</span>
                <span className="text-charcoal font-medium">
                  {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-beige-dark/80 pt-3">
                <span className="text-xs uppercase tracking-[0.18em] text-forest font-medium">
                  Estimated Total
                </span>
                <span className="font-serif text-2xl text-forest">{formatINR(total)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <MagneticButton className="w-full" strength={0.14} maxOffset={5}>
                <Link
                  to="/checkout"
                  onClick={() => setIsDrawerOpen(false)}
                  data-cursor="cta"
                  className="btn-primary w-full group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </MagneticButton>
              <Link
                to="/cart"
                onClick={() => setIsDrawerOpen(false)}
                className="btn-outline w-full py-3"
              >
                View Full Bag
              </Link>
            </div>
            <p className="text-center text-[10px] tracking-[0.1em] text-charcoal-subtle">
              Demo cart persisted locally in your browser.
            </p>
          </div>
        )}
      </aside>
    </div>
  )
}
