import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import CartProvider from './context/CartProvider.jsx'
import ToastProvider from './context/ToastProvider.jsx'
import FavoritesProvider from './context/FavoritesProvider.jsx'
import ProductsProvider from './context/ProductsProvider.jsx'
import RecentlyViewedProvider from './context/RecentlyViewedProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProductsProvider>
      <ToastProvider>
        <CartProvider>
          <RecentlyViewedProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </RecentlyViewedProvider>
        </CartProvider>
      </ToastProvider>
      </ProductsProvider>
    </BrowserRouter>
  </StrictMode>,
)