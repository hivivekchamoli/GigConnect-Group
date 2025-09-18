import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gigconnectlogo from '../assets/gigconnectlogo.svg'

// Constants
const MOBILE_BREAKPOINT = 768
const SCROLL_THRESHOLD = 10

// Navigation items configuration
const NAV_ITEMS = [
    { href: '#features', label: 'Features' },
    { href: '#explore', label: 'Explore' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const location = useLocation()

    // Memoized close menu handler
    const closeMenu = useCallback(() => setIsOpen(false), [])

    // Throttled scroll handler for better performance
    const handleScroll = useCallback(() => {
        const scrolled = window.scrollY > SCROLL_THRESHOLD
        setIsScrolled(scrolled)
    }, [])

    // Setup scroll listener with throttling
    useEffect(() => {
        handleScroll() // Check initial scroll position

        let ticking = false
        const throttledScrollHandler = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll()
                    ticking = false
                })
                ticking = true
            }
        }

        window.addEventListener('scroll', throttledScrollHandler, { passive: true })
        return () => window.removeEventListener('scroll', throttledScrollHandler)
    }, [handleScroll])

    // Close mobile menu on route change
    useEffect(() => {
        if (isOpen) closeMenu()
    }, [location.pathname, isOpen, closeMenu])

    // Handle window resize and keyboard events
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= MOBILE_BREAKPOINT && isOpen) {
                closeMenu()
            }
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                closeMenu()
            }
        }

        window.addEventListener('resize', handleResize)
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, closeMenu])

    // Memoized class names to prevent unnecessary re-renders
    const navbarClasses = useMemo(() => ({
        container: `mt-4 mb-4 rounded-2xl transition-all duration-300 ${
            isScrolled
                ? 'bg-white/60 backdrop-blur-md shadow-sm'
                : 'bg-transparent'
        }`,
        inner: `flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-12'
        }`
    }), [isScrolled])

    // Render navigation items
    const renderNavItems = useCallback((isMobile = false) => {
        const baseClass = isMobile
            ? 'rounded-lg px-3 py-2 text-slate-800 hover:bg-slate-100/80 hover:text-slate-900 transition-all duration-200 ease-out'
            : 'text-slate-700 hover:text-slate-900 relative transition-all duration-300 ease-out hover:scale-105 after:content-[""] after:absolute after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#193587] after:to-[#860D67] after:left-1/2 after:bottom-[-4px] after:transition-all after:duration-300 after:ease-out hover:after:w-full hover:after:left-0'

        return NAV_ITEMS.map(({ href, label }) => (
            <a
                key={href}
                href={href}
                className={baseClass}
                onClick={isMobile ? closeMenu : undefined}
            >
                {label}
            </a>
        ))
    }, [closeMenu])

    // Menu toggle icon component
    const MenuIcon = useMemo(() => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            {isOpen ? (
                <path
                    fillRule="evenodd"
                    d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06z"
                    clipRule="evenodd"
                />
            ) : (
                <path
                    fillRule="evenodd"
                    d="M3.75 6.75A.75.75 0 0 1 4.5 6h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75zm0 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75zm.75 4.5a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5h-15z"
                    clipRule="evenodd"
                />
            )}
        </svg>
    ), [isOpen])

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav className="mx-4 sm:mx-8 lg:mx-[120px] px-4 sm:px-6 lg:px-8">
                <div className={navbarClasses.container}>
                    <div className={navbarClasses.inner}>
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3 flex-shrink-0">
                            <img
                                src={gigconnectlogo}
                                alt="GigConnect logo"
                                className="h-9 w-9"
                                loading="eager"
                            />
                            <span className="text-lg md:text-xl font-extrabold tracking-tight leading-normal inline-block pt-0.5 bg-gradient-to-r from-[#193587] to-[#860D67] bg-clip-text text-transparent">
                                GigConnect
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8 ml-6">
                            {renderNavItems()}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                            <Link
                                className="group px-4 h-10 inline-flex items-center leading-none rounded-xl border border-slate-200 text-slate-700 hover:bg-white/90 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm transition-all duration-200 ease-out whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 hover:scale-105 active:scale-95"
                                to="/login"
                            >
                                <span className="relative">
                                    Sign in
                                </span>
                            </Link>
                            <Link
                                className="group px-4 h-10 inline-flex items-center leading-none rounded-xl bg-gradient-to-r from-[#193587] to-[#860D67] text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200 ease-out whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 hover:scale-105 active:scale-95 relative overflow-hidden"
                                to="/signup"
                            >
                                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                                <span className="relative">
                                    Join
                                </span>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            onClick={() => setIsOpen(!isOpen)}
                            className={`md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 hover:scale-105 active:scale-95 ${
                                isScrolled
                                    ? 'border border-white/40 bg-white/60 text-slate-800 backdrop-blur-md hover:bg-white/80 hover:border-white/60'
                                    : 'border border-slate-300/50 bg-white/80 text-slate-800 hover:bg-white hover:border-slate-400/60 hover:shadow-sm'
                            }`}
                        >
                            <span className={`transition-transform duration-200 ease-out ${isOpen ? 'rotate-90' : ''}`}>
                                {MenuIcon}
                            </span>
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {isOpen && (
                        <>
                            {/* Backdrop */}
                            <div
                                className="fixed inset-0 bg-black/20 backdrop-blur-[1px] md:hidden z-40"
                                onClick={closeMenu}
                                aria-hidden="true"
                            />

                            {/* Mobile Menu Panel */}
                            <div
                                id="mobile-menu"
                                className="fixed top-[72px] left-0 right-0 md:hidden px-4 pb-4 pt-2 border-t border-white/40 z-50"
                                role="dialog"
                                aria-label="Mobile navigation menu"
                            >
                                <div className="mx-[24px] rounded-2xl bg-white/90 backdrop-blur-md shadow-xl p-3">
                                    <div className="flex flex-col gap-2">
                                        {renderNavItems(true)}

                                        <div className="h-px bg-white/50 my-1" role="separator" />

                                        <Link
                                            onClick={closeMenu}
                                            className="rounded-lg px-3 py-2 text-slate-800 hover:bg-slate-100/80 hover:text-slate-900 transition-all duration-200 ease-out hover:scale-105 active:scale-95"
                                            to="/login"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            onClick={closeMenu}
                                            className="rounded-lg px-3 py-2 text-white bg-gradient-to-r from-[#193587] to-[#860D67] hover:shadow-md hover:shadow-purple-500/25 transition-all duration-200 ease-out font-medium hover:scale-105 active:scale-95 relative overflow-hidden group"
                                            to="/signup"
                                        >
                                            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                                            <span className="relative">Sign up</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </nav>
        </header>
    )
}