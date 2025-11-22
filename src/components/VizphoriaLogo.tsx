import { motion } from "motion/react";
import vizphoriaLogo from "figma:asset/d93410d9296458d0887d88758c36167cb7ab5ca9.png";

interface VizphoriaLogoProps {
  size?: "small" | "medium" | "large";
  animated?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function VizphoriaLogo({ 
  size = "medium", 
  animated = false,
  showSubtitle = true,
  className = "" 
}: VizphoriaLogoProps) {
  const sizeClasses = {
    small: "w-48 md:w-64",
    medium: "w-64 md:w-96",
    large: "w-96 md:w-[600px]",
  };

  const LogoContent = () => (
    <div className={`inline-flex flex-col items-center ${className}`}>
      {/* Main logo image */}
      <motion.div
        animate={animated ? {
          y: [0, -8, 0],
        } : {}}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Glow effect behind logo */}
        <div 
          className="absolute inset-0 blur-3xl opacity-30"
          style={{ 
            background: 'radial-gradient(ellipse, #C9A227 0%, transparent 70%)',
            transform: 'scale(1.3)',
          }}
        />
        
        <img 
          src={vizphoriaLogo} 
          alt="Vizphoria - A Renaissance Celebration"
          className={`${sizeClasses[size]} relative z-10 drop-shadow-2xl`}
          style={{
            filter: 'drop-shadow(0 10px 20px rgba(201, 162, 39, 0.3))',
          }}
        />
      </motion.div>

      {/* Subtitle */}
      {showSubtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`font-['EB_Garamond'] italic text-[#660000] mt-4 ${
            size === 'large' ? 'text-xl md:text-3xl' : 
            size === 'medium' ? 'text-lg md:text-xl' : 
            'text-sm md:text-base'
          }`}
        >
          A Renaissance Celebration
        </motion.p>
      )}
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1, 
          type: "spring",
          stiffness: 100 
        }}
      >
        <LogoContent />
      </motion.div>
    );
  }

  return <LogoContent />;
}
