import ProductCard from './ProductCard'

export default function ProductGrid({ products, onResetFilters }) {
  if (!products.length) {
    return (
      <div className="border border-beige-dark bg-beige-light/50 px-6 py-20 text-center">
        <p className="eyebrow justify-center mb-4">No Matches Found</p>
        <h3 className="font-serif text-3xl text-forest">
          Nothing aligned with your current filter.
        </h3>
        <p className="mt-3 text-sm text-charcoal-muted font-light max-w-md mx-auto">
          Try widening your search terms or clearing the category filter to explore the complete
          AURELLE apothecary.
        </p>
        {onResetFilters && (
          <button type="button" onClick={onResetFilters} className="btn-outline mt-8">
            View Complete Collection
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-9">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
