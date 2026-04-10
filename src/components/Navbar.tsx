import { useEffect, useState } from "react"

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
        setScrolled(window.scrollY > 20)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id)
        if (el) {
        el.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            scrolled
            ? "bg-black/90 backdrop-blur border-b border-gray-800"
            : "bg-transparent"
        }`}
        >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

            {/* LOGO */}
            <div className="flex items-center gap-2 cursor-pointer">
            <img
                src="/ndrsLogoWithe.png"
                alt="Logo"
                className="w-15 h-15 object-contain"
                onClick={() => scrollToSection("hero")}
            />
            
            </div>

            {/* NAV LINKS */}
            <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            
            <li
                onClick={() => scrollToSection("projects")}
                className="hover:text-white transition cursor-pointer"
            >
                Projects
            </li>

            <li
                onClick={() => scrollToSection("about")}
                className="hover:text-white transition cursor-pointer"
            >
                About
            </li>

            <li
                onClick={() => scrollToSection("contact")}
                className="hover:text-white transition cursor-pointer"
            >
                Contact
            </li>

            </ul>

            {/* CTA */}
            <button
            onClick={() => scrollToSection("contact")}
            className="hidden md:block bg-white text-black px-5 py-2 rounded-xl text-sm font-medium hover:scale-105 transition"
            >
            Hire Me
            </button>

        </div>
        </nav>
    )
}