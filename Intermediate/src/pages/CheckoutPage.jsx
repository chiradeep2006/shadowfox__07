import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  CreditCard,
  Info,
  Landmark,
  Package,
  ShieldCheck,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../utils/formatPrice'

const PAYMENT_METHODS = [
  {
    id: 'card-demo',
    title: 'Credit / Debit Card (Demo)',
    desc: 'Simulated selection — no card number required',
    icon: CreditCard,
  },
  {
    id: 'upi-demo',
    title: 'Instant Transfer / UPI (Demo)',
    desc: 'Simulated selection — no bank details collected',
    icon: Landmark,
  },
  {
    id: 'cod-demo',
    title: 'Pay on Delivery (Demo)',
    desc: 'Preview of offline settlement option',
    icon: Package,
  },
]

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  notes: '',
}

export default function CheckoutPage() {
  const { items, subtotal, discount, shipping, total, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [paymentMethod, setPaymentMethod] = useState('card-demo')
  const [errors, setErrors] = useState({})
  const [orderPlaced, setOrderPlaced] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Please enter a full name (demo).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.address.trim()) next.address = 'Please enter a street address.'
    if (!form.city.trim()) next.city = 'Please enter a city.'
    if (!form.postalCode.trim()) next.postalCode = 'Please enter a postal code.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const orderNumber = `AUR-${Math.floor(100000 + Math.random() * 900000)}`
    setOrderPlaced({
      orderNumber,
      name: form.fullName,
      email: form.email,
      city: form.city,
      total,
      payment: PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title,
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
    })
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="bg-ivory min-h-[75vh] py-20 sm:py-28">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl border border-beige-dark bg-beige-light/50 p-8 sm:p-14 text-center animate-fade-up">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-ivory mb-6">
              <Check className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <p className="eyebrow justify-center mb-4">Demonstration Order Confirmed</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-forest">
              Thank you, <span className="italic">{orderPlaced.name}.</span>
            </h1>
            <p className="mt-4 text-sm leading-[1.8] text-charcoal-muted font-light">
              Your simulated order <strong className="text-forest">{orderPlaced.orderNumber}</strong>{' '}
              has been previewed successfully. No real charge was made, and no data was sent to a
              server.
            </p>

            <div className="mt-8 border-t border-b border-beige-dark py-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">Items</p>
                <p className="font-serif text-xl text-forest mt-1">{orderPlaced.itemCount}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">Total</p>
                <p className="font-serif text-xl text-forest mt-1">
                  {formatINR(orderPlaced.total)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">City</p>
                <p className="font-serif text-xl text-forest mt-1 truncate">
                  {orderPlaced.city}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">Mode</p>
                <p className="text-xs font-medium text-forest mt-2">Demo Only</p>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/shop" className="btn-primary">
                Continue Exploring
              </Link>
              <Link to="/" className="btn-outline">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-ivory min-h-[75vh] py-14 sm:py-20">
      <div className="container-editorial">
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal-subtle hover:text-forest transition-colors mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Bag</span>
          </Link>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] font-light text-forest leading-none">
            Checkout <span className="italic text-charcoal-subtle text-3xl">(Demo)</span>
          </h1>
        </div>

        {/* Explicit Demonstration Notice */}
        <div className="mb-10 flex items-start gap-3.5 border border-gold/60 bg-beige-light/70 px-5 py-4 text-sm text-charcoal-muted">
          <Info className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
          <p className="font-light leading-relaxed">
            <strong className="font-medium text-forest">Demonstration Interface Only:</strong> This
            checkout simulates the AURELLE shopping experience for portfolio evaluation. Please do
            not enter real personal or payment credentials—no payments are processed.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="border border-beige-dark bg-beige-light/45 px-6 py-20 text-center">
            <h2 className="font-serif text-3xl text-forest">Add items before checking out</h2>
            <p className="mt-2 text-sm text-charcoal-muted font-light">
              Your bag is empty. Visit the collection to preview the checkout journey.
            </p>
            <Link to="/shop" className="btn-primary mt-7">
              Explore Collection
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            {/* Left Form Sections */}
            <div className="lg:col-span-7 space-y-12">
              {/* Customer Info */}
              <section>
                <h2 className="font-serif text-2xl text-forest pb-3 border-b border-beige-dark mb-6">
                  01 · Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Maya Kapoor"
                      className={`input-boxed ${errors.fullName ? 'border-red-700/70' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={`input-boxed ${errors.email ? 'border-red-700/70' : ''}`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Optional demo field"
                      className="input-boxed"
                    />
                  </div>
                </div>
              </section>

              {/* Delivery Address */}
              <section>
                <h2 className="font-serif text-2xl text-forest pb-3 border-b border-beige-dark mb-6">
                  02 · Delivery Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Apartment, studio, or street name"
                      className={`input-boxed ${errors.address ? 'border-red-700/70' : ''}`}
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.address}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="City"
                      className={`input-boxed ${errors.city ? 'border-red-700/70' : ''}`}
                    />
                    {errors.city && <p className="mt-1.5 text-xs text-red-800">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      State / Region
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="State or province"
                      className="input-boxed"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={form.postalCode}
                      onChange={handleChange}
                      placeholder="Postal code"
                      className={`input-boxed ${errors.postalCode ? 'border-red-700/70' : ''}`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.postalCode}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal-subtle mb-2">
                      Country
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      className="input-boxed"
                    >
                      <option>India</option>
                      <option>France</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>Australia</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Payment Selection (Simulated only) */}
              <section>
                <h2 className="font-serif text-2xl text-forest pb-3 border-b border-beige-dark mb-6">
                  03 · Payment Method Selection
                </h2>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = method.icon
                    const active = paymentMethod === method.id
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full text-left p-5 border flex items-center gap-4 transition-all duration-300 ${
                          active
                            ? 'border-forest bg-forest/[0.04]'
                            : 'border-beige-dark bg-ivory hover:border-forest/40'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 rounded-full border items-center justify-center shrink-0 ${
                            active ? 'border-forest' : 'border-charcoal-subtle/50'
                          }`}
                        >
                          {active && <span className="h-2.5 w-2.5 rounded-full bg-forest" />}
                        </span>
                        <Icon className="h-5 w-5 text-forest shrink-0" strokeWidth={1.35} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-forest">{method.title}</p>
                          <p className="text-xs text-charcoal-subtle mt-0.5">{method.desc}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            </div>

            {/* Right Sticky Order Summary */}
            <aside className="lg:col-span-5 bg-beige-light/65 border border-beige-dark p-7 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl text-forest border-b border-beige-dark pb-4">
                Order Summary
              </h2>

              <ul className="divide-y divide-beige-dark/80 my-4 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={item.id} className="py-4 flex items-center gap-4">
                    <div className="relative h-16 w-14 shrink-0 bg-ivory border border-beige-dark/70 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg text-forest truncate">{item.name}</p>
                      <p className="text-[11px] text-charcoal-subtle">Qty {item.quantity}</p>
                    </div>
                    <span className="font-serif text-lg text-forest shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-3 border-t border-beige-dark pt-5 text-sm">
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Subtotal</dt>
                  <dd className="text-charcoal font-medium">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Discount (Ritual Savings)</dt>
                  <dd className={`font-medium ${discount > 0 ? 'text-forest' : 'text-charcoal'}`}>
                    {discount > 0 ? `−${formatINR(discount)}` : formatINR(0)}
                  </dd>
                </div>
                <div className="flex justify-between text-charcoal-muted">
                  <dt>Shipping</dt>
                  <dd className="text-charcoal font-medium">
                    {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-beige-dark pt-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-forest font-medium">
                    Demo Total (INR)
                  </dt>
                  <dd className="font-serif text-3xl text-forest">{formatINR(total)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                data-cursor="cta"
                className="btn-primary w-full mt-7 h-14 active:scale-[0.98]"
              >
                <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
                <span>Complete Demo Order — {formatINR(total)}</span>
              </button>
              <p className="mt-3 text-center text-[11px] text-charcoal-subtle">
                Clicking confirm clears the demo cart and shows a simulated receipt.
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  )
}
