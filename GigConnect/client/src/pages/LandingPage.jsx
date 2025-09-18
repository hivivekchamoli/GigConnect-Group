import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import AnimatedGradientBackground from '../components/AnimatedGradientBackground'
import Card from '../components/Card'

export default function LandingPage() {
    const buttonClasses = useMemo(() => ({
        primary: "inline-flex items-center justify-center rounded-full bg-white text-slate-900 px-6 py-3 font-semibold hover:bg-white/90 hover:shadow-lg transition-all duration-200 ease-out hover:scale-105 active:scale-95",
        secondary: "inline-flex items-center justify-center rounded-xl bg-white/90 text-slate-900 px-6 py-3 font-semibold hover:bg-white hover:shadow-lg transition-all duration-200 ease-out hover:scale-105 active:scale-95"
    }), [])
    return (
        <>
            <Navbar />
            <AnimatedGradientBackground />

            <main className="relative z-10">
                <section className="mx-[120px] mt-12">
                    <h2 className="text-slate-900 text-2xl font-bold mb-4">Popular services</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        {[0,1,2,3].map(i => (
                            <div key={i} className="h-40 rounded-2xl bg-[#5e0a0a]" />
                        ))}
                    </div>
                </section>

                <section className="mx-[120px] mt-12">
                    <div className="rounded-3xl bg-[#2c8a8a] p-20 text-white grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold mb-3">Stuck at vibe coding?</h3>
                            <p className="text-white/90 mb-6">Get matched with the right expert to turn your prototype into a real, working product.</p>
                            <Link to="/experts" className={buttonClasses.primary}>
                                Find an expert
                            </Link>
                        </div>
                        <div>
                            <div className="h-80  rounded-2xl bg-gradient-to-br from-indigo-400 via-pink-400 to-orange-300" />
                        </div>
                    </div>
                </section>

                <section className="mx-[120px] my-12">
                    <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 p-8 lg:p-12 text-white text-center shadow-2xlr">
                        <div className="max-w-2xl mx-auto space-y-6">
                            <h4 className="mb-2 text-3xl lg:text-2xl font-bold">
                                Freelance services at your fingertips
                            </h4>
                            <p className="text-white/80 text-sm ">
                                Join thousands of professionals and clients connecting on GigConnect
                            </p>
                            <Link to="/signup" className={buttonClasses.secondary}>
                                Join GigConnect
                            </Link>
                        </div></div>
                </section>
            </main>
        </>
    )
}