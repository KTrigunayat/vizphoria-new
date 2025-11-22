import { useEffect } from "react";

export function RegisterPage() {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div
          className="text-center mb-16"
        >
          <h1 className="font-['Playfair_Display'] text-6xl text-[#660000] mb-4">
            Registration
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mb-6" />
          <p className="font-['EB_Garamond'] text-xl text-[#4A0000] max-w-3xl mx-auto">
            Join us in this Renaissance celebration. Please fill out the form below to register.
          </p>
        </div>

        {/* Embedded Google Form Container */}
        <div
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-[#F5F1E8] to-[#EDE9E0] rounded-3xl p-6 md:p-10 border-4 border-[#C9A227] shadow-2xl">
            
            {/* --- Ornamental Decorations (pointer-events-none added so they don't block clicks) --- */}
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#C9A227]/20 to-transparent rounded-t-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#C9A227]/20 to-transparent rounded-b-2xl pointer-events-none" />
            
            <div className="absolute top-6 left-6 w-16 h-16 border-t-4 border-l-4 border-[#660000]/30 rounded-tl-2xl pointer-events-none" />
            <div className="absolute top-6 right-6 w-16 h-16 border-t-4 border-r-4 border-[#660000]/30 rounded-tr-2xl pointer-events-none" />
            <div className="absolute bottom-6 left-6 w-16 h-16 border-b-4 border-l-4 border-[#660000]/30 rounded-bl-2xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-16 h-16 border-b-4 border-r-4 border-[#660000]/30 rounded-br-2xl pointer-events-none" />

            {/* --- Form Summary --- */}
            <div className="relative z-10 mb-6 text-center">
              <div
                className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border-2 border-[#C9A227]/30"
              >
                <h2 className="font-['Playfair_Display'] text-2xl text-[#660000] mb-3">
                  Register for Vizphoria
                </h2>
                <p className="font-['EB_Garamond'] text-lg text-[#4A0000] mb-4">
                  Join us for an unforgettable Renaissance celebration! Fill out the form below to secure your spot at Vizphoria.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm font-['EB_Garamond'] text-[#660000]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#C9A227] rounded-full"></div>
                    <span>Events & Activities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#C9A227] rounded-full"></div>
                    <span>Cultural Performances</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#C9A227] rounded-full"></div>
                    <span>Workshops & More</span>
                  </div>
                </div>
              </div>
            </div>

            {/* --- The Iframe --- */}
            <div className="relative z-10 bg-white rounded-lg shadow-inner overflow-hidden">
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLScALuMAB-xvHMYo66rUBkZPN-Qb5U0KwIKLBzA7g6VTwVqlHg/viewform?embedded=true" 
                width="100%" 
                height="600" 
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                className="w-full block"
                title="Registration Form"
              >
                Loading…
              </iframe>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}