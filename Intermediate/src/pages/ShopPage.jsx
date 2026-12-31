import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductGrid from '../components/ProductGrid'
import Newsletter from '../components/Newsletter'
import { CATEGORIES, PRODUCTS } from '../data/products'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Sort: Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const initialSearch = searchParams.get('search') || ''

  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  )
  const [sortBy, setSortBy] = useState('featured')
  const [query, setQuery] = useState(initialSearch)

  useEffect(() => {
    const paramCat = searchParams.get('category')
    const paramSearch = searchParams.get('search')
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setCategory(paramCat)
    } else if (!paramCat) {
      setCategory('All')
    }
    if (paramSearch !== null) {
      setQuery(paramSearch)
    }
  }, [searchParams])

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat)
    const next = new URLSearchParams(searchParams)
    if (nextCat === 'All') {
      next.delete('category')
    } else {
      next.set('category', nextCat)
    }
    setSearchParams(next, { replace: true })
  }

  const handleReset = () => {
    setCategory('All')
    setSortBy('featured')
    setQuery('')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = PRODUCTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category
      if (!matchCat) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.keyIngredients.some((ing) => ing.name.toLowerCase().includes(q))
      )
    })

    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price)
    if (sortBy === 'name-asc') return [...base].sort((a, b) => a.name.localeCompare(b.name))
    return base
  }, [category, query, sortBy])

  return (
    <div className="bg-ivory min-h-screen">
      {/* Editorial Collection Header */}
      <section className="bg-beige/40 border-b border-beige-dark/70 py-16 sm:py-20">
        <div className="container-editorial">
          <div className="max-w-2xl animate-fade-up">
            <div className="eyebrow mb-5">The Apothecary</div>
            <h1 className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[1.03] text-forest">
              Shop the <span className="italic">Collection</span>
            </h1>
            <p className="mt-5 text-[15px] leading-[1.8] text-charcoal-muted font-light">
              Six essential formulations across five categories—thoughtfully edited for clarity,
              comfort, and everyday consistency. All ratings shown are illustrative sample data.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-beige-dark/80 sticky top-[68px] z-30 backdrop-blur-md bg-ivory/95">
        <div className="container-editorial py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`whitespace-nowrap px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] border transition-all duration-300 ${
                    active
                      ? 'bg-forest border-forest text-ivory'
                      : 'bg-transparent border-beige-dark text-charcoal-muted hover:border-forest/50 hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-charcoal-subtle"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search formulation or ingredient..."
                aria-label="Search products"
                className="w-full border border-beige-dark bg-ivory pl-9 pr-8 py-2.5 text-xs text-charcoal placeholder:text-charcoal-subtle/75 focus:border-forest focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-subtle hover:text-forest"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-charcoal-subtle"
                strokeWidth={1.5}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="w-full sm:w-48 appearance-none border border-beige-dark bg-ivory pl-9 pr-8 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-forest focus:border-forest focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-editorial">
          <div className="mb-8 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-charcoal-subtle">
            <span>
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'formulation' : 'formulations'}
              {category !== 'All' ? ` in ${category}` : ''}
            </span>
            {(category !== 'All' || query || sortBy !== 'featured') && (
              <button
                type="button"
                onClick={handleReset}
                className="text-forest border-b border-gold pb-0.5 hover:text-gold-dark transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          <ProductGrid products={filteredProducts} onResetFilters={handleReset} />
        </div>
      </section>

      <Newsletter />
    </div>
  )
}
