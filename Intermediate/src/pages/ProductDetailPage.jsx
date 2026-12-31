import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import MagneticButton from '../components/MagneticButton'
import { formatINR } from '../utils/formatPrice'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = useMemo(() => PRODUCTS.find((p) => p.id === id), [id])
  const [activeImg, setActiveImg] = useState(0)
  const [qty, setQty] = useState(1)
  const [openSection, setOpenSection] = useState('ingredients')

  useEffect(() => {
    setActiveImg(0)
    setQty(1)
    setOpenSection('ingredients')
  }, [id])

  if (!product) {
    return (
      <div className="container-editorial py-32 text-center">
        <p className="eyebrow justify-center mb-4">Not Found</p>
        <h1 className="font-serif text-4xl text-forest">Formulation Not Found</h1>
        <p className="mt-3 text-sm text-charcoal-muted">
          The product you were looking for is not part of the current Aurelle edition.
        </p>
        <Link to="/shop" className="btn-primary mt-8">
          Return to Collection
        </Link>
      </div>
    )
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aPair = product.pairingIds.includes(a.id) ? 1 : 0
      const bPair = product.pairingIds.includes(b.id) ? 1 : 0
      return bPair - aPair
    })
    .slice(0, 3)

  const handleBuyNow = () => {
    addToCart(product, qty, false)
    navigate('/checkout')
  }

  const toggle = (key) => setOpenSection((prev) => (prev === key ? '' : key))

  return (
    <div className="bg-ivory">
      {/* Breadcrumb bar */}
      <div className="border-b border-beige-dark/70 bg-ivory">
        <div className="container-editorial py-4 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-charcoal-subtle">
          <div className="flex items-center gap-2.5 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-forest transition-colors">
              Collection
            </Link>
            <span>/</span>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-forest transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-forest">{product.name}</span>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-forest hover:text-gold-dark shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
        </div>
      </div>

      {/* Main Product Detail Split */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-beige-dark/60">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-4">
              <div
                data-cursor="image"
                className="relative overflow-hidden bg-beige-light border border-beige-dark/70 aspect-[4/5] group"
              >
                <img
                  key={product.gallery[activeImg] || product.image}
                  src={product.gallery[activeImg] || product.image}
                  alt={`${product.name} — view ${activeImg + 1}`}
                  className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-luxury group-hover:scale-[1.05] animate-fade-in"
                />
                <span className="absolute top-5 left-5 bg-ivory/90 border border-beige-dark px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-forest">
                  {product.sku} · {product.tag}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    aria-label={`View gallery image ${idx + 1}`}
                    className={`relative overflow-hidden bg-beige-light aspect-[4/3] border transition-all duration-300 ${
                      activeImg === idx
                        ? 'border-forest ring-1 ring-forest/30'
                        : 'border-beige-dark opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info Column */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark">
                <span>{product.category}</span>
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span>{product.routineStep}</span>
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span>{product.timeOfDay}</span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.5rem,4vw,3.6rem)] font-light leading-[1.06] text-forest">
                {product.name}
              </h1>
              <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-charcoal-subtle">
                {product.subtitle} · {product.volume}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 pb-6 border-b border-beige-dark">
                <span className="font-serif text-4xl text-forest">
                  {formatINR(product.price)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-subtle">
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </span>
                  <span className="font-medium text-charcoal ml-1">
                    {product.sampleRating.toFixed(1)}
                  </span>
                  <span>({product.sampleReviews} sample ratings)</span>
                </span>
              </div>

              <p className="mt-6 text-[15px] leading-[1.85] text-charcoal-muted font-light">
                {product.description}
              </p>

              {/* Suited For chips */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle mr-2">
                  Well Suited For:
                </span>
                {product.skinTypes.map((st) => (
                  <span
                    key={st}
                    className="border border-beige-dark bg-beige-light/60 px-3 py-1 text-[11px] text-forest"
                  >
                    {st}
                  </span>
                ))}
              </div>

              {/* Purchase Controls */}
              <div className="mt-8 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="inline-flex items-center justify-between border border-beige-dark bg-ivory px-2 h-14 sm:w-36 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-charcoal hover:text-forest"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-medium text-forest w-6 text-center">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                      aria-label="Increase quantity"
                      className="p-2.5 text-charcoal hover:text-forest"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <MagneticButton className="flex-1" strength={0.16} maxOffset={5}>
                    <button
                      type="button"
                      data-cursor="add"
                      onClick={() => addToCart(product, qty, true)}
                      className="btn-primary w-full h-14 active:scale-[0.98]"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                      <span>Add to Cart — {formatINR(product.price * qty)}</span>
                    </button>
                  </MagneticButton>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="btn-outline w-full h-12"
                >
                  Proceed to Demo Checkout
                </button>
              </div>

              {/* Editorial Accordions */}
              <div className="mt-10 border-t border-beige-dark divide-y divide-beige-dark">
                {/* Key Ingredients */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggle('ingredients')}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-forest">
                      Ingredient Highlights &amp; INCI
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gold-dark transition-transform duration-300 ${
                        openSection === 'ingredients' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSection === 'ingredients' && (
                    <div className="pb-6 space-y-4 animate-fade-in">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {product.keyIngredients.map((ing) => (
                          <div
                            key={ing.name}
                            className="border border-beige-dark/80 bg-beige-light/40 p-4"
                          >
                            <p className="font-serif text-lg text-forest">{ing.name}</p>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-gold-dark mt-0.5">
                              {ing.role}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-charcoal-muted font-light">
                              {ing.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] leading-relaxed text-charcoal-subtle pt-2">
                        <strong className="font-medium text-charcoal">
                          Full Ingredient List (Illustrative):
                        </strong>{' '}
                        {product.fullIngredients}
                      </p>
                    </div>
                  )}
                </div>

                {/* Benefits */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggle('benefits')}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-forest">
                      Formulation Benefits
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gold-dark transition-transform duration-300 ${
                        openSection === 'benefits' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSection === 'benefits' && (
                    <div className="pb-6 animate-fade-in">
                      <ul className="space-y-3">
                        {product.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-sm text-charcoal-muted font-light"
                          >
                            <Check className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-[11px] text-charcoal-subtle italic">
                        Cosmetic skincare descriptions only; no medical outcomes are claimed or
                        guaranteed.
                      </p>
                    </div>
                  )}
                </div>

                {/* Usage */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggle('usage')}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-forest">
                      How to Use
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gold-dark transition-transform duration-300 ${
                        openSection === 'usage' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSection === 'usage' && (
                    <div className="pb-6 animate-fade-in">
                      <p className="text-sm leading-[1.8] text-charcoal-muted font-light">
                        {product.howToUse}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 sm:py-24 bg-beige/30">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="eyebrow mb-4">Complete the Ritual</div>
              <h2 className="font-serif text-4xl font-light text-forest">
                Pairs Thoughtfully <span className="italic">With</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-[11px] uppercase tracking-[0.2em] text-forest border-b border-gold pb-1 hover:text-gold-dark"
            >
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-9">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
