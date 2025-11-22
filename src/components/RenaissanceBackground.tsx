import { motion } from "motion/react";
import { useState, useEffect } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function RenaissanceBackground() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleClick = (e: MouseEvent) => {
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);

      // Remove ripple after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 2000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Pastel gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5EFD9] via-[#F0E8C8] to-[#E8DDB5]" />
      
      {/* Soft overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F5F1E8]/80 via-transparent to-[#E5D9B6]/60" />
      
      {/* Vintage paper texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Radial gradient vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#D4C5A0]/20" />
      
      {/* Fire Flames - Rising from bottom */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`flame-${i}`}
          className="absolute bottom-0"
          style={{
            left: `${(i + 1) * 12}%`,
          }}
        >
          <motion.div
            className="relative"
            animate={{
              y: [0, -400, -800],
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut",
            }}
          >
            {/* Flame shape */}
            <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
              <path
                d="M20 0 Q30 20 25 40 Q28 50 20 70 Q12 50 15 40 Q10 20 20 0"
                fill="url(#flame-gradient)"
                stroke="#C9A227"
                strokeWidth="1.5"
                opacity="0.8"
              />
              <defs>
                <linearGradient id="flame-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FFA500" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#FF6347" stopOpacity="0.3" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </motion.div>
      ))}

      {/* Fire Sparks */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`spark-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: `${Math.random() * 20}%`,
            width: "3px",
            height: "3px",
            background: "#FFD700",
            boxShadow: "0 0 10px #FFD700, 0 0 20px #FFA500",
          }}
          animate={{
            y: [0, -200 - Math.random() * 300],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 1, 1, 0],
            scale: [0, 1.5, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Water Drops with Golden Outline */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`waterdrop-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${-10 - Math.random() * 10}%`,
          }}
          animate={{
            y: [0, window.innerHeight + 100],
            x: [0, (Math.random() - 0.5) * 50],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        >
          {/* Water drop shape with golden outline */}
          <svg width="20" height="30" viewBox="0 0 20 30">
            <path
              d="M10 0 Q15 10 15 18 Q15 25 10 28 Q5 25 5 18 Q5 10 10 0"
              fill="rgba(135, 206, 235, 0.3)"
              stroke="#C9A227"
              strokeWidth="2"
            />
            {/* Shimmer effect */}
            <ellipse
              cx="8"
              cy="12"
              rx="2"
              ry="4"
              fill="rgba(255, 255, 255, 0.6)"
            />
          </svg>
        </motion.div>
      ))}

      {/* Top soft light rays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] opacity-[0.12] pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 left-1/2 w-[2px] h-full origin-top"
            style={{
              background: 'linear-gradient(to bottom, #D4C5A0, transparent)',
              transform: `translateX(-50%) rotate(${(i - 4) * 8}deg)`,
            }}
            animate={{
              opacity: [0.08, 0.18, 0.08],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
      
      {/* Floating golden particles - Softer pastel shimmer */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            background: 'radial-gradient(circle, #E5D4A8, #D4C5A0)',
          }}
          animate={{
            y: [0, -100 - Math.random() * 100],
            opacity: [0, 0.6, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Interactive Cursor Ripples */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full border-2 border-[#C9A227] pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            x: "-50%",
            y: "-50%",
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{
            width: 300,
            height: 300,
            opacity: 0,
          }}
          transition={{
            duration: 2,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Cursor glow effect */}
      <motion.div
        className="absolute w-32 h-32 rounded-full pointer-events-none blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(201, 162, 39, 0.3), transparent)',
          left: mousePosition.x,
          top: mousePosition.y,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Ornamental corner decorations - Enhanced Renaissance patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-[0.15]">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0 Q50 0 50 50 T0 100 M0 0 Q0 50 50 50 T100 0"
            stroke="#B8975A"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="50" cy="50" r="8" fill="#C9A227" opacity="0.3" />
          <path
            d="M20 20 L80 20 L80 80 L20 80 Z"
            stroke="#B8975A"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>
      
      <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.15] rotate-90">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0 Q50 0 50 50 T0 100 M0 0 Q0 50 50 50 T100 0"
            stroke="#B8975A"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="50" cy="50" r="8" fill="#C9A227" opacity="0.3" />
          <path
            d="M20 20 L80 20 L80 80 L20 80 Z"
            stroke="#B8975A"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>
      
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-[0.15] -rotate-90">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0 Q50 0 50 50 T0 100 M0 0 Q0 50 50 50 T100 0"
            stroke="#B8975A"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="50" cy="50" r="8" fill="#C9A227" opacity="0.3" />
          <path
            d="M20 20 L80 20 L80 80 L20 80 Z"
            stroke="#B8975A"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>
      
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-[0.15] rotate-180">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0 Q50 0 50 50 T0 100 M0 0 Q0 50 50 50 T100 0"
            stroke="#B8975A"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="50" cy="50" r="8" fill="#C9A227" opacity="0.3" />
          <path
            d="M20 20 L80 20 L80 80 L20 80 Z"
            stroke="#B8975A"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>
      
      {/* Decorative Renaissance borders */}
      <div className="absolute top-1/4 left-0 right-0 h-px opacity-[0.08]">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-[#B8975A] to-transparent" />
      </div>
      
      <div className="absolute bottom-1/4 left-0 right-0 h-px opacity-[0.08]">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-[#B8975A] to-transparent" />
      </div>
      
      {/* Center ornamental pattern */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.06]">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Decorative mandala-like pattern */}
          <circle cx="300" cy="300" r="200" stroke="#B8975A" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="150" stroke="#C9A227" strokeWidth="0.8" fill="none" />
          <circle cx="300" cy="300" r="100" stroke="#B8975A" strokeWidth="0.6" fill="none" />
          
          {/* Radial lines */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 300 + Math.cos(angle) * 80;
            const y1 = 300 + Math.sin(angle) * 80;
            const x2 = 300 + Math.cos(angle) * 220;
            const y2 = 300 + Math.sin(angle) * 220;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#B8975A"
                strokeWidth="0.5"
                opacity="0.4"
              />
            );
          })}
          
          {/* Decorative flourishes */}
          <path
            d="M300 100 Q320 120 300 140 Q280 120 300 100"
            fill="#C9A227"
            opacity="0.3"
          />
          <path
            d="M300 500 Q320 480 300 460 Q280 480 300 500"
            fill="#C9A227"
            opacity="0.3"
          />
          <path
            d="M100 300 Q120 280 140 300 Q120 320 100 300"
            fill="#C9A227"
            opacity="0.3"
          />
          <path
            d="M500 300 Q480 280 460 300 Q480 320 500 300"
            fill="#C9A227"
            opacity="0.3"
          />
        </svg>
      </div>
      
      {/* Animated ambient orbs - Softer pastel colors */}
      <motion.div
        className="absolute top-20 left-[10%] w-[450px] h-[450px] rounded-full opacity-[0.18] blur-3xl"
        style={{ background: 'radial-gradient(circle, #E5D4A8, transparent)' }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.12, 0.22, 0.12],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-[15%] w-[500px] h-[500px] rounded-full opacity-[0.15] blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4C5A0, transparent)' }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.1, 0.18, 0.1],
          x: [0, -40, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute top-1/3 right-[20%] w-[350px] h-[350px] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: 'radial-gradient(circle, #F0E8C8, transparent)' }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.15, 0.08],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
