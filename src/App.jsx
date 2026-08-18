import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { BookingProvider } from './context/BookingContext'
import { ToastProvider } from './context/ToastContext'
import { WishlistProvider } from './context/WishlistContext'
import { ThemeProvider } from './context/ThemeContext'
import { ChatProvider } from './context/ChatContext'
import { CouponProvider } from './context/CouponContext'

import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Toast from './components/common/Toast'
import ProtectedRoute from './components/common/ProtectedRoute'
import ChatWindow from './components/chat/ChatWindow'

import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import EquipmentRentalPage from './pages/EquipmentRentalPage'
import BookingPage from './pages/BookingPage'
import PaymentPage from './pages/PaymentPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import TrackingPage from './pages/TrackingPage'
import UserDashboardPage from './pages/UserDashboardPage'
import ProviderDashboardPage from './pages/ProviderDashboardPage'
import ProviderProfilePage from './pages/ProviderProfilePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AboutPage from './pages/AboutPage'
import FAQPage from './pages/FAQPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import WishlistPage from './pages/WishlistPage'
import ComparisonPage from './pages/ComparisonPage'
import SubscriptionPage from './pages/SubscriptionPage'
import ChatPage from './pages/ChatPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminServicesPage from './pages/AdminServicesPage'
import AdminProvidersPage from './pages/AdminProvidersPage'
import AdminBookingsPage from './pages/AdminBookingsPage'

import ROUTES from './constants/routes'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <ToastProvider>
            <AuthProvider>
              <BookingProvider>
                <WishlistProvider>
                  <CouponProvider>
                    <ChatProvider>

                      <Navbar />

                      <main className="page-wrapper">
                        <Routes>
                          {/* Public Routes */}
                          <Route path={ROUTES.HOME} element={<HomePage />} />
                          <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
                          <Route path={ROUTES.SERVICE_DETAIL} element={<ServiceDetailPage />} />
                          <Route path={ROUTES.EQUIPMENT_RENTAL} element={<EquipmentRentalPage />} />
                          <Route path={ROUTES.PROVIDER_PROFILE} element={<ProviderProfilePage />} />
                          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
                          <Route path={ROUTES.FAQ} element={<FAQPage />} />
                          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
                          <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />
                          <Route path={ROUTES.COMPARISON} element={<ComparisonPage />} />
                          <Route path={ROUTES.SUBSCRIPTION} element={<SubscriptionPage />} />
                          <Route path={ROUTES.CHAT} element={<ChatPage />} />

                          {/* Auth Routes */}
                          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

                          {/* Protected Customer Routes */}
                          <Route path={ROUTES.BOOKING} element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
                          <Route path={ROUTES.PAYMENT} element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
                          <Route path={ROUTES.ORDER_CONFIRMATION} element={<ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>} />
                          <Route path={ROUTES.TRACKING} element={<ProtectedRoute><TrackingPage /></ProtectedRoute>} />
                          <Route path={ROUTES.USER_DASHBOARD} element={<ProtectedRoute><UserDashboardPage /></ProtectedRoute>} />

                          {/* Protected Provider Routes */}
                          <Route path={ROUTES.PROVIDER_DASHBOARD} element={<ProtectedRoute requireProvider><ProviderDashboardPage /></ProtectedRoute>} />

                          {/* Admin Routes */}
                          <Route path={ROUTES.ADMIN_DASHBOARD} element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
                          <Route path={ROUTES.ADMIN_SERVICES} element={<ProtectedRoute><AdminServicesPage /></ProtectedRoute>} />
                          <Route path={ROUTES.ADMIN_PROVIDERS} element={<ProtectedRoute><AdminProvidersPage /></ProtectedRoute>} />
                          <Route path={ROUTES.ADMIN_BOOKINGS} element={<ProtectedRoute><AdminBookingsPage /></ProtectedRoute>} />

                          {/* 404 */}
                          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
                        </Routes>
                      </main>

                      <Footer />
                      <Toast />
                      <ChatWindow />

                    </ChatProvider>
                  </CouponProvider>
                </WishlistProvider>
              </BookingProvider>
            </AuthProvider>
          </ToastProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App