import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import ScrollManager from "./components/ScrollManager"
import Footer from "./components/Footer"
import BackToTop from "./components/BackToTop"
import ProductsGate from "./components/ProductsGate"
import Home from "./pages/Home"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import FavoritesPage from "./pages/FavoritesPage"
import CookieConsent from "./components/CookieConsent"
import WhatsAppButton from "./components/WhatsAppButton"
import PrivacyPolicy from "./pages/legal/PrivacyPolicy"
import Terms from "./pages/legal/Terms"
import CookiePolicy from "./pages/legal/CookiePolicy"
import RefundPolicy from "./pages/legal/RefundPolicy"
import FAQ from "./pages/FAQ"
import NotFound from "./pages/NotFound"
import AccessibilityPanel from "./components/AccessibilityPanel"
import RouteAnnouncer from "./components/RouteAnnouncer"
import AnnouncementBar from "./components/AnnouncementBar"

const About = lazy(() => import("./pages/About"))

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Accesibilidad: permite saltar el menú y llegar directo al
          contenido con un solo Tab + Enter, sin recorrer todo el header
          en cada página. Invisible hasta que alguien navega con teclado. */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-950"
      >
        Saltar al contenido
      </a>

      <ScrollManager />
      <AnnouncementBar />
      <Header />
      <main id="contenido" className="pb-16 sm:pb-0">
        <ProductsGate>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/favoritos" element={<FavoritesPage />} />
            <Route path="/politica-de-privacidad" element={<PrivacyPolicy />} />
            <Route path="/terminos-y-condiciones" element={<Terms />} />
            <Route path="/politica-de-cookies" element={<CookiePolicy />} />
            <Route path="/politica-de-reembolso" element={<RefundPolicy />} />
            <Route path="/preguntas-frecuentes" element={<FAQ />} />
            <Route path="/nosotros" element={<Suspense fallback={<div role="status" className="mx-auto max-w-6xl px-4 py-10 text-neutral-300">Cargando información del proyecto...</div>}><About /></Suspense>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ProductsGate>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
      <CookieConsent />
      <AccessibilityPanel />
      <RouteAnnouncer />
    </div>
  )
}

export default App