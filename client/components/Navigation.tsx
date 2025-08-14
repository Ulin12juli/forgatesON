import { useState, useEffect } from "react";
import { Menu, X, ChevronRight, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const menuItems = [
    { name: "Beranda", href: "/", icon: "🏠" },
    { name: "Tentang", href: "/tentang", icon: "👥" },
    { name: "Layanan", href: "/layanan", icon: "⚡" },
    { name: "Portofolio", href: "/portofolio", icon: "💼" },
    { name: "Kontak", href: "/kontak", icon: "📞" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-gray-200/60 shadow-xl py-1"
            : "bg-white/90 backdrop-blur-lg border-b border-gray-100/50 shadow-lg py-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-500 ease-out ${
              isScrolled ? "h-10" : "h-12"
            }`}
          >
            {/* Enhanced Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center group">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  <span
                    className={`relative font-display font-bold bg-gradient-to-r from-brand-navy via-blue-700 to-indigo-700 bg-clip-text text-transparent transition-all duration-300 group-hover:from-brand-accent group-hover:to-blue-500 ${
                      isScrolled ? "text-lg" : "text-xl"
                    }`}
                  >
                    <span className="opacity-80 text-brand-navy/60">&lt;/&gt;</span> For Gates
                  </span>
                </div>
              </Link>
            </div>

            {/* Enhanced Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-1 lg:space-x-2">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="relative group"
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div
                      className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 overflow-hidden ${
                        location.pathname === item.href
                          ? "text-white font-semibold shadow-md"
                          : "text-gray-700 hover:text-brand-navy"
                      }`}
                    >
                      {/* Background for active/hover state */}
                      <div
                        className={`absolute inset-0 transition-all duration-300 ${
                          location.pathname === item.href
                            ? "bg-gradient-to-r from-brand-navy to-blue-700 scale-100"
                            : hoveredItem === item.name
                            ? "bg-gradient-to-r from-gray-100 to-gray-50 scale-100"
                            : "scale-0"
                        }`}
                      />
                      
                      {/* Shimmer effect */}
                      {(location.pathname === item.href || hoveredItem === item.name) && (
                        <div className="absolute inset-0 -top-2 -bottom-2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      )}
                      
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="text-xs">{item.icon}</span>
                        {item.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Enhanced CTA Button */}
            <div className="hidden md:block">
              <Link to="/les-privat" className="group">
                <Button
                  className={`relative overflow-hidden bg-gradient-to-r from-brand-accent via-yellow-400 to-orange-400 hover:from-yellow-400 hover:to-orange-500 text-brand-navy font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 ${
                    isScrolled ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
                  }`}
                >
                  {/* Button shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
                  
                  <span className="relative z-10 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 transition-transform group-hover:rotate-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                    </svg>
                    Les Privat
                    <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="md:hidden">
                              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 ${
                  isMenuOpen 
                    ? "bg-brand-navy text-white shadow-lg scale-105" 
                    : "text-gray-700 hover:text-brand-navy hover:bg-gray-100 active:bg-gray-200"
                }`}
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
                type="button"
              >
                <div className="relative w-5 h-5">
                  <div className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'rotate-180 scale-75' : 'rotate-0 scale-100'}`}>
                    {isMenuOpen ? (
                      <X className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Menu className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile menu */}
      {isMenuOpen && (
        <>
          {/* Mobile menu overlay with animation */}
          <div
            className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/40 backdrop-blur-sm z-50 animate-in fade-in duration-300"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Enhanced Mobile menu panel */}
          <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-[60] animate-in slide-in-from-right duration-300">
            <div className="flex flex-col h-full bg-gradient-to-br from-white via-gray-50/50 to-white">
              {/* Enhanced Mobile header */}
              <div className="relative flex items-center justify-between p-6 border-b border-gray-200/80 bg-gradient-to-r from-gray-50/50 to-white">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/5 to-transparent opacity-50"></div>
                <span className="relative text-xl font-display font-bold bg-gradient-to-r from-brand-navy to-blue-700 bg-clip-text text-transparent">
                  <span className="opacity-70">&lt;/&gt;</span> For Gates
                </span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="relative p-2 rounded-xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Enhanced Mobile navigation */}
              <div className="flex-1 px-6 py-8 overflow-y-auto">
                <nav className="space-y-2">
                  {menuItems.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`group flex items-center px-4 py-4 text-base font-medium rounded-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                        location.pathname === item.href
                          ? "text-white bg-gradient-to-r from-brand-navy to-blue-700 font-bold shadow-lg"
                          : "text-gray-700 hover:text-brand-navy hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:shadow-md"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="text-lg mr-3 transition-transform group-hover:scale-110">
                        {item.icon}
                      </span>
                      <span className="flex-1">{item.name}</span>
                      {location.pathname === item.href ? (
                        <div className="w-2 h-2 bg-brand-accent rounded-full shadow-sm animate-pulse" />
                      ) : (
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1" />
                      )}
                    </Link>
                  ))}
                </nav>

                {/* Enhanced Mobile CTA */}
                <div className="mt-8 animate-in slide-in-from-bottom duration-500 delay-300">
                  <Link to="/les-privat">
                    <Button
                      className="group w-full bg-gradient-to-r from-brand-accent via-yellow-400 to-orange-400 hover:from-yellow-400 hover:to-orange-500 text-brand-navy font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 relative overflow-hidden"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {/* Button shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <svg
                          className="w-5 h-5 transition-transform group-hover:rotate-12"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 14l9-5-9-5-9 5 9 5z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                          />
                        </svg>
                        <span>Mulai Les Privat</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Button>
                  </Link>
                </div>

                {/* Enhanced mobile contact info */}
                <div className="mt-8 pt-8 border-t border-gray-200/60 animate-in slide-in-from-bottom duration-500 delay-500">
                  <div className="space-y-4">
                    <h3 className="font-bold text-brand-navy flex items-center gap-2">
                      <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></span>
                      Kontak Cepat
                    </h3>
                    
                    <div className="space-y-3 text-sm">
                      <a href="mailto:hello@forgates.com" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Mail className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Email</p>
                          <p className="text-gray-600">hello@forgates.com</p>
                        </div>
                      </a>
                      
                      <a href="tel:+62123456789" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Phone className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Telepon</p>
                          <p className="text-gray-600">+62 123 456 789</p>
                        </div>
                      </a>
                      
                      <div className="group flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105">
                        <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <MapPin className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Lokasi</p>
                          <p className="text-gray-600">Surabaya, Jawa Timur</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navigation;