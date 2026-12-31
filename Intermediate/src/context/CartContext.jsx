import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import {
  FREE_SHIPPING_THRESHOLD,
  RITUAL_DISCOUNT_RATE,
  RITUAL_DISCOUNT_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../utils/formatPrice'

const STORAGE_KEY = 'aurelle_cart_inr_v2'
const CartContext = createContext(null)

function readInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [toast, setToast] = useState(null)
  const [cartPulse, setCartPulse] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage quota errors
    }
  }, [items])

  const triggerToast = useCallback((message, subtext) => {
    setToast({ id: Date.now(), message, subtext })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const addToCart = useCallback(
    (product, quantity = 1, openDrawer = false) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id)
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
          )
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            volume: product.volume,
            image: product.image,
            quantity,
          },
        ]
      })
      setCartPulse(false)
      requestAnimationFrame(() => setCartPulse(true))
      setTimeout(() => setCartPulse(false), 500)
      triggerToast('Added to Bag', `${quantity} × ${product.name}`)
      if (openDrawer) setIsDrawerOpen(true)
    },
    [triggerToast]
  )

  const addMultipleToCart = useCallback(
    (productsList) => {
      setItems((prev) => {
        const next = [...prev]
        for (const product of productsList) {
          const idx = next.findIndex((i) => i.id === product.id)
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 }
          } else {
            next.push({
              id: product.id,
              name: product.name,
              category: product.category,
              price: product.price,
              volume: product.volume,
              image: product.image,
              quantity: 1,
            })
          }
        }
        return next
      })
      setCartPulse(true)
      setTimeout(() => setCartPulse(false), 500)
      triggerToast('Routine Added to Bag', `${productsList.length} curated steps selected`)
      setIsDrawerOpen(true)
    },
    [triggerToast]
  )

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const updateQuantity = useCallback((id, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id))
      return
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: Math.min(nextQty, 20) } : i))
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totals = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const discount =
      subtotal >= RITUAL_DISCOUNT_THRESHOLD
        ? Math.round(subtotal * RITUAL_DISCOUNT_RATE)
        : 0
    const discountedSubtotal = subtotal - discount
    const shipping =
      subtotal === 0 ? 0 : discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
    const total = discountedSubtotal + shipping
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal)
    const discountRemaining = Math.max(0, RITUAL_DISCOUNT_THRESHOLD - subtotal)
    return {
      count,
      subtotal,
      discount,
      shipping,
      total,
      freeShippingRemaining,
      discountRemaining,
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      ...totals,
      isDrawerOpen,
      setIsDrawerOpen,
      quickViewProduct,
      setQuickViewProduct,
      toast,
      cartPulse,
      addToCart,
      addMultipleToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      triggerToast,
    }),
    [
      items,
      totals,
      isDrawerOpen,
      quickViewProduct,
      toast,
      cartPulse,
      addToCart,
      addMultipleToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      triggerToast,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
