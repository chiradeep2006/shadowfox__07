import { Check } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast } = useCart()
  if (!toast) return null

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[60] max-w-xs bg-forest text-ivory px-5 py-4 shadow-elevated border border-gold/30 animate-toast flex items-start gap-3.5 pointer-events-none"
    >
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-forest-dark">
        <Check className="h-3 w-3" strokeWidth={2.5} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light">
          {toast.message}
        </p>
        {toast.subtext && (
          <p className="mt-0.5 text-xs text-ivory/85 truncate">{toast.subtext}</p>
        )}
      </div>
    </div>
  )
}
