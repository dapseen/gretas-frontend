import { Link } from 'react-router-dom'
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'

const footerLinks = {
  about: [
    { to: '/about', label: 'Our Story' },
    { to: '/impact', label: 'Our Impact' },
    { to: '/about#team', label: 'Our Team' },
  ],
  support: [
    { to: '/donate', label: 'Donate Money' },
    { to: '/donate#items', label: 'Donate Items' },
    { to: '/contact', label: 'Volunteer' },
  ],
  legal: [
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms of Use' },
    { to: '/accessibility', label: 'Accessibility' },
  ],
}

const socialLinks = [
  { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
  { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      {/* Main Footer */}
      <div className="container section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/logo-white.svg"
                alt="Greta's Hope Foundation"
                className="h-12 w-auto min-w-[140px] object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Restoring dignity and hope by redistributing clothing, medical supplies, and essential items to children and underserved communities.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-hope-blue hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* About Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-white">About Us</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-hope-blue transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Get Involved</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-hope-blue transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-hope-blue flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:hello@gretashope.org"
                  className="text-gray-400 hover:text-hope-blue transition-colors text-sm"
                >
                  hello@gretashope.org
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-hope-blue flex-shrink-0 mt-0.5" />
                <a
                  href="tel:+441234567890"
                  className="text-gray-400 hover:text-hope-blue transition-colors text-sm"
                >
                  +44 123 456 7890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-hope-blue flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  London, United Kingdom
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Greta's Hope Foundation. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-gray-500 hover:text-gray-300 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-compassion-red" /> for a better world
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
