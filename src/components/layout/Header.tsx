import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Heart, ChevronDown } from 'lucide-react'

type NavItem = {
  to: string
  label: string
}

type NavGroup = {
  label: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Our Impact',
    items: [{ to: '/impact', label: 'See Our Impact' }],
  },
  {
    label: 'Get Involved',
    items: [
      { to: '/donate', label: 'Donate Money' },
      { to: '/donate#items', label: 'Donate Items' },
      { to: '/donate', label: 'Ways to Give' },
    ],
  },
  {
    label: 'About Us',
    items: [
      { to: '/about', label: 'Our Story' },
      { to: '/contact', label: 'Contact' },
    ],
  },
]

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setExpandedMobileGroup(null)
    setOpenDropdown(null)
  }, [location.pathname])

  const isOnHome = location.pathname === '/'
  const isTransparent = isOnHome && !isScrolled

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent text-white'
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-100 text-gray-600'
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={isTransparent ? '/logo-white.svg' : '/logo.svg'}
              alt="Greta's Hope Foundation"
              className="h-12 w-auto min-w-[140px] object-contain"
            />
          </Link>

          {/* Desktop Navigation with Dropdowns */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-white'
                  : 'text-gray-600 hover:text-hope-blue'
              }`}
            >
              Home
            </Link>
            {navGroups.map((group) => (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {group.items.length === 1 ? (
                  <Link
                    to={group.items[0].to}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isTransparent
                        ? 'text-white/90 hover:text-white'
                        : 'text-gray-600 hover:text-hope-blue'
                    }`}
                  >
                    {group.label}
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isTransparent
                          ? 'text-white/90 hover:text-white'
                          : 'text-gray-600 hover:text-hope-blue'
                      }`}
                    >
                      {group.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {openDropdown === group.label && (
                      <div className="absolute top-full left-0 mt-1 py-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100">
                        {group.items.map((item) => (
                          <Link
                            key={item.to + item.label}
                            to={item.to}
                            className="block px-4 py-2 text-sm text-gray-600 hover:bg-hope-blue/10 hover:text-hope-blue transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/impact"
              className={`text-sm font-medium transition-colors ${
                isTransparent ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-hope-blue'
              }`}
            >
              See Our Impact
            </Link>
            <Link to="/donate" className="btn btn-gold">
              <Heart className="w-4 h-4" />
              Donate Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`md:hidden p-2 transition-colors ${
              isTransparent ? 'text-white' : 'text-gray-600 hover:text-hope-blue'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="container py-4 space-y-1">
            <NavLink
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'bg-hope-blue/10 text-hope-blue' : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              Home
            </NavLink>
            {navGroups.map((group) => (
              <div key={group.label}>
                {group.items.length === 1 ? (
                  <NavLink
                    to={group.items[0].to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                        isActive ? 'bg-hope-blue/10 text-hope-blue' : 'text-gray-600 hover:bg-gray-50'
                      }`
                    }
                  >
                    {group.label}
                  </NavLink>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileGroup(
                          expandedMobileGroup === group.label ? null : group.label
                        )
                      }
                      className="flex items-center justify-between w-full py-3 px-4 rounded-lg text-base font-medium text-gray-600 hover:bg-gray-50"
                    >
                      {group.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          expandedMobileGroup === group.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedMobileGroup === group.label && (
                      <div className="pl-6 pb-2 space-y-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.to + item.label}
                            to={item.to}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2 px-4 text-sm text-gray-600 hover:text-hope-blue rounded-lg"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
            <div className="pt-4 px-4 space-y-2">
              <Link
                to="/impact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 px-4 text-center font-medium text-hope-blue hover:bg-hope-blue/10 rounded-lg"
              >
                See Our Impact
              </Link>
              <Link
                to="/donate"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn btn-primary w-full justify-center"
              >
                <Heart className="w-4 h-4" />
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
