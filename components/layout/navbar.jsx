import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <div>
            <nav className="flex items-center gap-x-10 justify-between max-w-7xl mx-auto p-4">
                <div className="flex items-center justify-center text-2xl bg-neutral-800 text-white p-2 rounded-lg w-10 h-10">
                    T
                </div>

                <div className="flex items-center gap-x-4">
                    <Link href={"/"} className="text-xl font-light text-neutral-600">
                        Home
                    </Link>

                    <Link href={"/"} className="text-xl font-light text-neutral-600">
                        Pricing
                    </Link>

                    <Link href={"/"} className="text-xl font-light text-neutral-600">
                        Features
                    </Link>

                    <Link href={"/"} className="text-xl font-light text-neutral-600">
                        Contact Us
                    </Link>

                    <Link href={"/"} className="ml-6 bg-neutral-800 rounded-full text-xl text-white px-6 py-2 ">
                        Get Started
                    </Link>
                </div>
            </nav>
        </div>
    )
}

export default Navbar