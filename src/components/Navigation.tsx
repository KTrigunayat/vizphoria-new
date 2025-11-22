import { useState, useEffect } from "react";
import { Menu, X, Crown } from "lucide-react";
import { RenaissanceSidebar } from "./RenaissanceSidebar";
import atriaLogo from "figma:asset/ab5c549a1ac3318241c75bbd65dfb35df7856bf3.png";
import vizphoriaLogo from "figma:asset/d93410d9296458d0887d88758c36167cb7ab5ca9.png";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "events", label: "Events" },
    { id: "schedule", label: "Schedule" },
    { id: "gallery", label: "Gallery" },
    { id: "register", label: "Register"},
    { id: "contact", label: "Contact" },
    

  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#660000] shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Vizphoria Logo - Left */}
            <div
              className="cursor-pointer"
              onClick={() => handleNavClick("home")}
            >
              <img 
                src={vizphoriaLogo} 
                alt="Vizphoria"
                className={`h-14 w-auto transition-all duration-300 ${
                  scrolled ? "drop-shadow-xl" : "drop-shadow-lg"
                }`}
                style={{
                  filter: scrolled 
                    ? 'drop-shadow(0 4px 8px rgba(229, 193, 88, 0.4))' 
                    : 'drop-shadow(0 4px 12px rgba(201, 162, 39, 0.3))',
                }}
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-5 py-2 rounded-full font-['EB_Garamond'] text-lg transition-all duration-300 relative overflow-hidden group ${
                      scrolled
                        ? "text-white hover:text-[#E5C158]"
                        : "text-[#660000] hover:text-[#C9A227]"
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#C9A227]/0 via-[#C9A227]/20 to-[#C9A227]/0 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </a>
                ) : (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-5 py-2 rounded-full font-['EB_Garamond'] text-lg transition-all duration-300 relative overflow-hidden group ${
                      currentPage === item.id
                        ? "text-[#C9A227]"
                        : scrolled
                        ? "text-white hover:text-[#E5C158]"
                        : "text-[#660000] hover:text-[#C9A227]"
                    }`}
                  >
                    {currentPage === item.id && (
                      <div
                        className="absolute inset-0 bg-white/10 rounded-full border border-[#C9A227]/50"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#C9A227]/0 via-[#C9A227]/20 to-[#C9A227]/0 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </button>
                )
              ))}
            </div>

            {/* Atria University Logo - Right Side (Desktop) */}
            <div
              className="hidden lg:flex items-center"
            >
              <div 
                className="relative px-4 py-2 rounded-lg overflow-hidden"
                style={{
                  background: scrolled 
                    ? 'linear-gradient(135deg, #660000 0%, #8B0000 100%)'
                    : 'linear-gradient(135deg, #F5F1E8 0%, #E8DCC8 100%)',
                  boxShadow: scrolled
                    ? '0 4px 12px rgba(102, 0, 0, 0.3)'
                    : '0 4px 12px rgba(201, 162, 39, 0.2)',
                  border: `1px solid ${scrolled ? 'rgba(201, 162, 39, 0.3)' : 'rgba(102, 0, 0, 0.1)'}`,
                }}
              >
                <img
                  src={atriaLogo}
                  alt="Atria University"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>

            {/* Mobile: Atria Logo + Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <div>
                <div 
                  className="relative px-3 py-1.5 rounded-lg overflow-hidden"
                  style={{
                    background: scrolled 
                      ? 'linear-gradient(135deg, #660000 0%, #8B0000 100%)'
                      : 'linear-gradient(135deg, #F5F1E8 0%, #E8DCC8 100%)',
                    boxShadow: scrolled
                      ? '0 4px 12px rgba(102, 0, 0, 0.3)'
                      : '0 4px 12px rgba(201, 162, 39, 0.2)',
                    border: `1px solid ${scrolled ? 'rgba(201, 162, 39, 0.3)' : 'rgba(102, 0, 0, 0.1)'}`,
                  }}
                >
                  <img
                    src={atriaLogo}
                    alt="Atria University"
                    className="h-8 w-auto object-contain"
                  />
                </div>
              </div>

              <button
                className={`p-2 ${
                  scrolled ? "text-white" : "text-[#660000]"
                }`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Open menu"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>

        {/* Ornamental bottom border */}
        {scrolled && (
          <div
            className="h-[2px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent"
          />
        )}
      </nav>

      {/* Renaissance Sidebar */}
      {mobileMenuOpen && (
        <RenaissanceSidebar
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          currentPage={currentPage}
          onNavigate={onPageChange}
        />
      )}
    </>
  );
}
