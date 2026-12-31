import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import MagneticButton from '../components/MagneticButton'
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../utils/formatPrice'

export default function CartPage() {
  const {
    items,
    count,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingRemaining,
    discountRemaining,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart()

  return (
    <div className="bg-ivory min-h-[75vh] py-16 sm:py-20">
      <div className="container-editorial">
        <div className="border-b border-beige-dark pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="eyebrow mb-4">Your Selection</div>
            <h1 className="font-serif text-[clamp(2.6rem,4.5vw,4rem)] font-light text-forest leading-none">
              Shopping Bag <span className="italic text-charcoal-subtle text-3xl">({count})</span>
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-[11px] uppercase tracking-[0.18em] text-charcoal-subtle hover:text-forest self-start sm:self-auto"
            >
              Clear Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="border border-beige-dark bg-beige-light/45 px-6 py-24 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-beige-dark bg-ivory text-forest mb-6">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.25} />
            </div>
            <h2 className="font-serif text-3xl text-forest">Your shopping bag is empty</h2>
            <p className="mt-3 text-sm text-charcoal-muted font-light max-w-md mx-auto">
              Begin building your morning or evening routine with our collection of six
              thoughtfully formulated essentials.
            </p>
            <Link to="/shop" className="btn-primary mt-8">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Items table */}
            <div className="lg:col-span-8">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-beige-dark text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Subtotal</div>
              </div>

              <ul className="divide-y divide-beige-dark/80">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    <div className="sm:col-span-6 flex items-center gap-5">
                      <Link
                        to={`/product/${item.id}`}
                        className="h-28 w-24 shrink-0 overflow-hidden bg-beige-light border border-beige-dark/70"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </Link>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                          {item.category}
                        </p>
                        <Link
                          to={`/product/${item.id}`}
                          className="mt-1 block font-serif text-2xl text-forest hover:text-forest-light transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-charcoal-subtle">
                          {formatINR(item.price)} · {item.volume}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle hover:text-forest transition-colors"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-3 flex sm:justify-center">
                      <div className="inline-flex items-center border border-beige-dark bg-ivory">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-3 py-2.5 text-charcoal hover:text-forest"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-forest">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-3 py-2.5 text-charcoal hover:text-forest"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-3 flex items-center justify-between sm:justify-end">
                      <span className="sm:hidden text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">
                        Subtotal
                      </span>
                      <span className="font-serif text-2xl text-forest">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-beige-dark">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-forest hover:text-gold-dark transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* Summary sidebar */}
            <aside className="lg:col-span-4 bg-beige-light/65 border border-beige-dark p-7 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl text-forest border-b border-beige-dark pb-4">
                Order Summary
              </h2>

              <div className="mt-5 mb-6">
                <p className="text-xs text-charcoal-muted">
                  {freeShippingRemaining === 0 ? (
                    <span className="text-forest font-medium">
                      Complimentary shipping unlocked
                      {discountRemaining > 0
                        ? ` · Add ${formatINR(discountRemaining)} for 10% Ritual Savings.`
                        : ' · 10% Ritual Savings applied.'}
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <strong className="text-forest">
                        {formatINR(freeShippingRemaining)}
                      </strong>{' '}
                      more to unlock complimentary shipping.
                    </>
                  )}
                </p>
                <div className="mt-2 h-[2px] w-full bg-beige-dark">
                  <div
                    className="h-full bg-forest transition-all duration-500"
                    style={{
                      width: `${Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Subtotal</dt>
                  <dd className="text-charcoal font-medium">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Discount (10% above ₹1,999)</dt>
                  <dd className={`font-medium ${discount > 0 ? 'text-forest' : 'text-charcoal'}`}>
                    {discount > 0 ? `−${formatINR(discount)}` : formatINR(0)}
                  </dd>
                </div>
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Standard Shipping</dt>
                  <dd className="text-charcoal font-medium">
                    {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-beige-dark pt-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-forest font-medium">
                    Estimated Total
                  </dt>
                  <dd className="font-serif text-3xl text-forest">{formatINR(total)}</dd>
                </div>
              </dl>

              <MagneticButton className="w-full mt-8" strength={0.15} maxOffset={5}>
                <Link
                  to="/checkout"
                  data-cursor="cta"
                  className="btn-primary w-full group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </MagneticButton>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-charcoal-subtle">
                Demonstration checkout interface. No real payment or personal data is collected.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
