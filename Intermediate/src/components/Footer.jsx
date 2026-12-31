import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'

export default function Footer() {
  return (
    <footer data-surface="dark" className="bg-forest-dark text-ivory pt-20 pb-12">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandMark tone="light" size="lg" showTagline />
            <p className="mt-6 max-w-sm text-sm leading-[1.82] text-ivory/70 font-light">
              AURELLE is a fictional modern luxury skincare house created for the ShadowFox UI/UX
              Design Internship — Intermediate Level. All products, reviews, and checkout steps are
              for demonstration purposes only.
            </p>
          </div>

          {/* Shop */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light mb-5">
              Apothecary
            </h4>
            <ul className="space-y-3 text-sm text-ivory/75 font-light">
              <li>
                <Link to="/shop" className="hover:text-ivory transition-colors">
                  All Formulations
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Cleansers" className="hover:text-ivory transition-colors">
                  Cleansers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Serums" className="hover:text-ivory transition-colors">
                  Serums
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Moisturisers"
                  className="hover:text-ivory transition-colors"
                >
                  Moisturisers
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Sunscreens"
                  className="hover:text-ivory transition-colors"
                >
                  Sunscreens
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Treatments"
                  className="hover:text-ivory transition-colors"
                >
                  Treatments
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light mb-5">
              The House
            </h4>
            <ul className="space-y-3 text-sm text-ivory/75 font-light">
              <li>
                <Link to="/#philosophy" className="hover:text-ivory transition-colors">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link to="/#ingredients" className="hover:text-ivory transition-colors">
                  Ingredient Journal
                </Link>
              </li>
              <li>
                <Link to="/#routine" className="hover:text-ivory transition-colors">
                  Build Your Routine
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-ivory transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-ivory transition-colors">
                  Demo Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio info */}
          <div className="md:col-span-3">
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light mb-5">
              Concept Studio
            </h4>
            <p className="text-sm leading-[1.8] text-ivory/75 font-light">
              24 Rue des Archives (Fictional)
              <br />
              75004 Paris · Studio Monograph
            </p>
            <p className="mt-4 text-xs text-ivory/55 leading-relaxed">
              Designed with warm ivory, deep forest green, and champagne gold to demonstrate
              editorial luxury e-commerce craft.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-ivory/50">
          <p>© {new Date().getFullYear()} AURELLE · Fictional Brand Experience</p>
          <p>ShadowFox UI/UX Design Internship Showcase</p>
        </div>
      </div>
    </footer>
  )
}
