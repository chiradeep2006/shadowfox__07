import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Eye, Plus, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../utils/formatPrice'

export default function ProductCard({ product }) {
  const { addToCart, setQuickViewProduct } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1, false)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  const handleQuickView = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setQuickViewProduct(product)
  }

  return (
    <article className="group flex flex-col bg-ivory border border-beige-dark/80 transition-all duration-500 ease-luxury hover:border-forest/35 hover:shadow-elevated">
      {/* Studio Image Well */}
      <div className="relative overflow-hidden bg-beige-light aspect-[3/4]">
        <Link
          to={`/product/${product.id}`}
          data-cursor="product"
          className="block h-full w-full"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-[950ms] ease-luxury group-hover:scale-[1.06]"
          />
        </Link>

        {/* Quiet top badges */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="bg-ivory/90 backdrop-blur-sm border border-beige-dark/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-forest">
            {product.tag}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/70 bg-ivory/80 backdrop-blur-sm px-2.5 py-1">
            {product.timeOfDay}
          </span>
        </div>

        {/* Hover Quick View Trigger */}
        <button
          type="button"
          onClick={handleQuickView}
          data-cursor="quickview"
          className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 bg-ivory/95 backdrop-blur-md border border-beige-dark py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-forest opacity-100 sm:opacity-0 sm:translate-y-3 transition-all duration-300 ease-luxury group-hover:opacity-100 group-hover:translate-y-0 hover:bg-forest hover:text-ivory hover:border-forest"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Metadata Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
            {product.category}
          </span>
          <span
            className="inline-flex items-center gap-1 text-[11px] text-charcoal-subtle"
            title="Illustrative sample rating"
          >
            <Star className="h-3 w-3 fill-gold text-gold" strokeWidth={1.5} />
            <span className="font-medium text-charcoal">{product.sampleRating.toFixed(1)}</span>
            <span className="text-[10px] text-charcoal-subtle">(sample)</span>
          </span>
        </div>

        <Link to={`/product/${product.id}`} data-cursor="product" className="mt-2.5 block">
          <h3 className="font-serif text-[25px] leading-[1.15] text-forest transition-colors group-hover:text-forest-light">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2.5 line-clamp-2 text-[13px] leading-[1.68] text-charcoal-muted font-light flex-1">
          {product.shortDescription}
        </p>

        {/* Price + Action Bar */}
        <div className="mt-6 pt-5 border-t border-beige-dark/80 flex items-center justify-between gap-3">
          <div>
            <p className="font-serif text-2xl text-forest leading-none">
              {formatINR(product.price)}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-charcoal-subtle">
              {product.volume}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            data-cursor="add"
            className={`inline-flex items-center gap-2 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-luxury active:scale-95 ${
              justAdded
                ? 'bg-gold text-forest-dark animate-add-ripple'
                : 'bg-forest text-ivory hover:bg-forest-light'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
