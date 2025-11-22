import { motion } from "motion/react";
import { X } from "lucide-react";
import atriaLogo from "figma:asset/17073266ce4269f397f8bd1a676d53ce50642983.png";

interface RenaissanceSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: "home", label: "Home" },
  { id: "events", label: "Events" },
  { id: "schedule", label: "Schedule" },
  { id: "register", label: "Register" },
  { id: "gallery", label: "Gallery" },
  { id: "sponsors", label: "Sponsors" },
  { id: "contact", label: "Contact" },
];

export function RenaissanceSidebar({
  isOpen,
  onClose,
  currentPage,
  onNavigate,
}: RenaissanceSidebarProps) {
  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    onClose();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/50 z-50"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 h-full w-80 bg-[#5A0000] z-50 shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#C9A227] hover:text-[#E5C158] transition-colors"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Sidebar Content */}
        <div className="flex flex-col h-full px-8 py-8">
          {/* Logo Area */}
          <div className="flex flex-col items-center mb-10 pt-6">
            <div className="relative w-48 h-auto">
              <img
                src={atriaLogo}
                alt="Atria University"
                className="w-full h-auto object-contain"
                style={{
                  mixBlendMode: 'screen',
                  filter: 'brightness(1.1) contrast(1.1)',
                }}
              />
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex flex-col space-y-6">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-['EB_Garamond'] text-xl py-2 px-4 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? "text-[#F5F1E8] bg-[#C9A227]/20 border-l-4 border-[#C9A227]"
                    : "text-[#C9A227] hover:text-[#E5C158] hover:bg-[#C9A227]/10 hover:pl-6"
                }`}
                style={{
                  letterSpacing: "0.02em",
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Bottom Decorative Element */}
          <div className="mt-auto pt-8">
            <div className="flex items-center justify-center gap-2">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A227]" />
              <div className="w-2 h-2 rounded-full bg-[#C9A227]" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A227]" />
            </div>
            <p className="text-center font-['EB_Garamond'] text-[#C9A227]/60 text-sm mt-4">
              Vizphoria 2025
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
}
