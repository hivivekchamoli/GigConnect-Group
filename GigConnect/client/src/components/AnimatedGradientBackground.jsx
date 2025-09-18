import React from 'react';

export default function AnimatedGradientBackground() {
    return (
        <div className="relative w-full h-screen overflow-hidden" style={{backgroundColor: '#08121A'}}>
            {/* Main animated gradient background */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-purple-900/20 to-blue-900/30"></div>
            </div>

            {/* Floating circular elements */}
            <div className="absolute inset-0">
                <div
                    className="absolute w-96 h-96 rounded-full opacity-70 blur-3xl animate-float-slow"
                    style={{
                        background: 'radial-gradient(circle, rgba(227, 24, 17, 0.8) 0%, rgba(227, 24, 17, 0.3) 40%, transparent 100%)',
                        top: '20%',
                        left: '10%',
                        animationDelay: '0s',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                ></div>
                <div
                    className="absolute w-80 h-80 rounded-full opacity-60 blur-2xl animate-float-medium"
                    style={{
                        background: 'radial-gradient(circle, rgba(227, 24, 17, 0.9) 0%, rgba(227, 24, 17, 0.4) 45%, transparent 100%)',
                        top: '40%',
                        right: '15%',
                        animationDelay: '-2s',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                ></div>
                <div
                    className="absolute w-64 h-64 rounded-full opacity-80 blur-xl animate-float-fast"
                    style={{
                        background: 'radial-gradient(circle, rgba(227, 24, 17, 0.7) 0%, rgba(227, 24, 17, 0.2) 50%, transparent 100%)',
                        bottom: '25%',
                        left: '25%',
                        animationDelay: '-4s',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                ></div>
                <div
                    className="absolute w-32 h-32 rounded-full opacity-70 blur-lg animate-float-medium"
                    style={{
                        background: 'radial-gradient(circle, rgba(227, 24, 17, 0.8) 0%, rgba(227, 24, 17, 0.3) 50%, transparent 100%)',
                        bottom: '15%',
                        right: '20%',
                        animationDelay: '-3s',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                ></div>
            </div>

            {/* Triangular elements */}
            <div className="absolute inset-0">

                <div
                    className="absolute w-0 h-0 opacity-50 blur-2xl animate-float-slow"
                    style={{
                        borderLeft: '120px solid transparent',
                        borderRight: '120px solid transparent',
                        borderBottom: '200px solid rgba(114, 29, 233, 0.6)',
                        top: '15%',
                        right: '20%',
                        animationDelay: '-1s',
                        filter: 'blur(20px)'
                    }}
                ></div>

                <div
                    className="absolute w-0 h-0 opacity-60 blur-xl animate-float-fast"
                    style={{
                        borderLeft: '80px solid transparent',
                        borderRight: '80px solid transparent',
                        borderBottom: '140px solid rgba(114, 29, 233, 0.7)',
                        bottom: '30%',
                        left: '15%',
                        animationDelay: '-3s',
                        filter: 'blur(15px)'
                    }}
                ></div>
                <div
                    className="absolute w-0 h-0 opacity-70 blur-lg animate-float-medium"
                    style={{
                        borderLeft: '60px solid transparent',
                        borderRight: '60px solid transparent',
                        borderTop: '100px solid rgba(114, 29, 233, 0.8)',
                        top: '50%',
                        left: '60%',
                        animationDelay: '-5s',
                        filter: 'blur(12px)'
                    }}
                ></div>
                <div
                    className="absolute w-0 h-0 opacity-50 blur-md animate-float-slow"
                    style={{
                        borderLeft: '40px solid transparent',
                        borderRight: '40px solid transparent',
                        borderBottom: '70px solid rgba(114, 29, 233, 0.5)',
                        bottom: '40%',
                        right: '30%',
                        animationDelay: '-7s',
                        filter: 'blur(10px)'
                    }}
                ></div>
            </div>

            {/* Star elements - Ultra Blurred */}
            <div className="absolute inset-0">

                <div
                    className="absolute opacity-40 animate-float-slow"
                    style={{
                        top: '25%',
                        left: '70%',
                        animationDelay: '-2s',
                        filter: 'blur(35px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '200px',
                            height: '200px',
                            background: 'rgba(255, 0, 238, 0.8)',
                        }}
                    ></div>
                </div>
                <div
                    className="absolute opacity-35 animate-float-medium"
                    style={{
                        top: '60%',
                        right: '25%',
                        animationDelay: '-4s',
                        filter: 'blur(32px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '180px',
                            height: '180px',
                            background: 'rgba(255, 0, 238, 0.7)',
                        }}
                    ></div>
                </div>
                <div
                    className="absolute opacity-50 animate-float-fast"
                    style={{
                        top: '10%',
                        left: '20%',
                        animationDelay: '-1s',
                        filter: 'blur(28px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '160px',
                            height: '160px',
                            background: 'rgba(255, 0, 238, 0.9)',
                        }}
                    ></div>
                </div>
                <div
                    className="absolute opacity-30 animate-float-medium"
                    style={{
                        bottom: '20%',
                        left: '45%',
                        animationDelay: '-6s',
                        filter: 'blur(24px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '140px',
                            height: '140px',
                            background: 'rgba(255, 0, 238, 0.6)',
                        }}
                    ></div>
                </div>
                <div
                    className="absolute opacity-45 animate-float-slow"
                    style={{
                        top: '45%',
                        right: '15%',
                        animationDelay: '-8s',
                        filter: 'blur(22px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '120px',
                            height: '120px',
                            background: 'rgba(255, 0, 238, 0.7)',
                        }}
                    ></div>
                </div>

                {/* Additional atmospheric ultra blurred star */}
                <div
                    className="absolute opacity-25 animate-float-slow"
                    style={{
                        bottom: '40%',
                        right: '50%',
                        animationDelay: '-10s',
                        filter: 'blur(38px)',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    <div
                        className="star-shape"
                        style={{
                            width: '220px',
                            height: '220px',
                            background: 'rgba(255, 0, 238, 0.5)',
                        }}
                    ></div>
                </div>
            </div>

            {/* Subtle noise texture overlay */}
            <div
                className="absolute inset-0 opacity-10 mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.3' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    willChange: 'opacity'
                }}
            ></div>

            {/* Content overlay */}
            <section className="relative z-10 text-white pt-24 md:pt-40 pb-12 md:pb-16">
                <div className="mx-auto max-w-screen-xl px-4 sm:px-6 text-center">
                    <h1
                        className="font-normal text-transparent bg-clip-text drop-shadow-2xl
                       text-[36px] leading-[44px]
                       sm:text-[44px] sm:leading-[54px]
                       md:text-[64px] md:leading-[74px]
                       lg:text-[70px] lg:leading-[85px]"
                        style={{
                            fontFamily: 'Impact, sans-serif',
                            backgroundImage: [
                                // Top-to-bottom soft metallic gradient for dark backgrounds
                                'linear-gradient(to bottom, #ffffff 0%, #e8e8e8 35%, #bdbdbd 70%, #909090 100%)',
                                // Subtle diagonal sheen
                                'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.0) 30%, rgba(255,255,255,0.18) 60%, rgba(255,255,255,0.0) 100%)',
                                // Fine noise texture (very light for dark bg)
                                "url('data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 128 128\\'%3E%3Cfilter id=\\'n\\'%3E%3CfeTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.8\\' numOctaves=\\'2\\' stitchTiles=\\'stitch\\'/%3E%3CfeColorMatrix type=\\'matrix\\' values=\\'0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0\\'/%3E%3C/filter%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' filter=\\'url(%23n)\\'/%3E%3C/svg%3E')"
                            ].join(', '),
                            backgroundSize: '100% 100%, 120% 120%, 160px 160px',
                            backgroundPosition: 'center, center, center',
                            backgroundRepeat: 'no-repeat, no-repeat, repeat',
                            backgroundBlendMode: 'normal, screen, normal'
                        }}
                    >
                        Turn Your Skills Into Success
                    </h1>
                    <p className="mt-3 mx-auto text-white/90 text-sm sm:text-base md:text-[20px] md:leading-[28px] max-w-3xl" style={{fontFamily: 'Roboto, system-ui, sans-serif'}}>
                        Join a community where freelancers thrive and clients connect effortlessly.
                    </p>

                    <div className="mt-8 flex items-center justify-center gap-3">
                        <div className="relative w-full max-w-[653px]">
                            <input
                                type="text"
                                placeholder="Search any services..."
                                className="w-full h-[66px] rounded-full border-2 border-white/80 bg-white/10 px-6 pr-[76px] placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"
                            />
                            <button
                                type="button"
                                className="absolute inset-y-1 right-1 w-[58px] rounded-[50px] grid place-items-center text-white/90 bg-white/10 hover:bg-white/20 hover:text-white transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 border border-white/20"
                                aria-label="Search"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-[24px] w-[24px] md:h-[26px] md:w-[26px]" aria-hidden="true">
                                    <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                                    <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="2" fill="none"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-center gap-4 flex-wrap">
                        <button
                            type="button"
                            className="w-[152px] h-[45px] rounded-[7px] border border-white/60 bg-white/15 box-border grid place-items-center text-white/90 text-[16px] leading-[19px] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/25 hover:shadow-lg hover:shadow-white/10"
                        >
                            Web development
                        </button>
                        <button
                            type="button"
                            className="w-[152px] h-[45px] rounded-[7px] border border-white/60 bg-white/15 box-border grid place-items-center text-white/90 text-[16px] leading-[19px] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/25 hover:shadow-lg hover:shadow-white/10"
                        >
                            Video Editing
                        </button>
                        <button
                            type="button"
                            className="w-[152px] h-[45px] rounded-[7px] border border-white/60 bg-white/15 box-border grid place-items-center text-white/90 text-[16px] leading-[19px] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/25 hover:shadow-lg hover:shadow-white/10"
                        >
                            Vibe Coding
                        </button>
                        <button
                            type="button"
                            className="w-[152px] h-[45px] rounded-[7px] border border-white/60 bg-white/15 box-border grid place-items-center text-white/90 text-[16px] leading-[19px] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/25 hover:shadow-lg hover:shadow-white/10"
                        >
                            Graphic designing
                        </button>
                    </div>
                </div>
            </section>

            {/* CSS for animations */}
            <style>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1);
          }
          33% {
            transform: translateY(-30px) translateX(20px) scale(1.1);
          }
          66% {
            transform: translateY(15px) translateX(-15px) scale(0.9);
          }
        }
        
        @keyframes float-medium {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1);
          }
          50% {
            transform: translateY(-40px) translateX(25px) scale(1.05);
          }
        }
        
        @keyframes float-fast {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1);
          }
          25% {
            transform: translateY(-20px) translateX(-10px) scale(1.1);
          }
          50% {
            transform: translateY(-35px) translateX(15px) scale(0.95);
          }
          75% {
            transform: translateY(-10px) translateX(30px) scale(1.05);
          }
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }
        
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
        
        .star-shape {
          position: relative;
          display: inline-block;
          transform: rotate(0deg);
        }
        
        .star-shape::before,
        .star-shape::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background: inherit;
        }
        
        .star-shape::before {
          transform: rotate(45deg);
        }
        
        .star-shape::after {
          transform: rotate(-45deg);
        }
      `}</style>
        </div>
    );
}


