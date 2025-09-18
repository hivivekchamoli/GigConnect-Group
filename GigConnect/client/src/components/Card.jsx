import React, { useMemo } from 'react'

// Constants for better maintainability
const CARD_DIMENSIONS = { width: 143, height: 147 }
const IMAGE_DIMENSIONS = { width: 95, height: 95, left: 24, top: 10 }
const TITLE_DIMENSIONS = { left: 1, top: 108, width: 141, height: 32 }

export default function Card({
                                 imageSrc,
                                 title,
                                 className = '',
                                 onClick,
                                 alt,
                                 loading = 'lazy'
                             }) {
    // Memoize styles to prevent recalculation on re-renders
    const styles = useMemo(() => ({
        card: {
            width: CARD_DIMENSIONS.width,
            height: CARD_DIMENSIONS.height
        },
        image: {
            left: IMAGE_DIMENSIONS.left,
            top: IMAGE_DIMENSIONS.top,
            width: IMAGE_DIMENSIONS.width,
            height: IMAGE_DIMENSIONS.height
        },
        title: {
            left: TITLE_DIMENSIONS.left,
            top: TITLE_DIMENSIONS.top,
            width: TITLE_DIMENSIONS.width,
            height: TITLE_DIMENSIONS.height
        }
    }), [])

    // Determine if the card is interactive
    const isInteractive = Boolean(onClick)

    // Generate alt text fallback
    const imageAlt = alt || `${title} illustration`

    return (
        <div
            className={`group relative select-none transition-all duration-200 ease-out hover:-translate-y-1 ${
                isInteractive
                    ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2'
                    : ''
            } ${className}`}
            style={styles.card}
            onClick={onClick}
            onKeyDown={isInteractive ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onClick?.(e)
                }
            } : undefined}
            tabIndex={isInteractive ? 0 : undefined}
            role={isInteractive ? 'button' : undefined}
            aria-label={isInteractive ? `Select ${title}` : undefined}
        >
            {/* Main glassmorphism surface */}
            <div className="absolute inset-0 rounded-[20px] bg-white/70 backdrop-blur-md border border-white/50 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-200 ease-out group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] group-hover:bg-white/75" />

            {/* Gradient overlay for depth */}
            <div className="pointer-events-none absolute inset-0 rounded-[20px] bg-gradient-to-br from-white/50 via-white/20 to-transparent opacity-60" />

            {/* Image container with improved overflow handling */}
            <div
                className="absolute overflow-hidden rounded-[12px] transition-all duration-200 ease-out group-hover:shadow-md"
                style={styles.image}
            >
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        loading={loading}
                        className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-105"
                        onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.nextElementSibling.style.display = 'flex'
                        }}
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        <div className="w-8 h-8 text-slate-400">
                            <svg fill="currentColor" viewBox="0 0 24 24">
                                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                            </svg>
                        </div>
                    </div>
                )}

                {/* Fallback for image load errors */}
                <div
                    className="hidden h-full w-full bg-gradient-to-br from-slate-100 to-slate-200 items-center justify-center"
                    style={{ display: 'none' }}
                >
                    <div className="w-8 h-8 text-slate-400">
                        <svg fill="currentColor" viewBox="0 0 24 24">
                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Enhanced title with better typography */}
            <div
                className="absolute text-center font-bold text-[14px] leading-4 text-slate-700 transition-colors duration-200 group-hover:text-slate-900 px-2 flex items-center justify-center"
                style={styles.title}
            >
                <span>
                    {title}
                </span>
            </div>

            {/* Enhanced brand gradient border on hover */}
            <div className="pointer-events-none absolute -inset-px rounded-[22px] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 bg-gradient-to-br from-[#193587]/20 via-[#193587]/5 to-[#860D67]/20" />
        </div>
    )
}