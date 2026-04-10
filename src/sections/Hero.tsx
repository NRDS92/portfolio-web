export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 bg-black text-white overflow-hidden" id="hero">
        
        {/* Background gradient subtle */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-900 opacity-80" />

        <div className="relative max-w-5xl text-center">
            
            {/* Tagline */}
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Frontend Engineer · Product Builder
            </p>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            I build digital products
            <br />
            <span className="text-gray-400">
                that users actually want to use
            </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            React & TypeScript specialist with a strong focus on UX, performance,
            and real-world product impact. Currently building a platform connecting
            the Latin community abroad.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-medium hover:scale-105 transition">
                View My Work
            </button>

            <button className="border border-gray-600 px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition">
                Contact Me
            </button>

            </div>
            <p className="text-sm text-gray-600 mt-6">
                Based in Germany · Open to opportunities
            </p>

        </div>
        </section>
    )
}