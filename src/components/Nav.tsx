import { useState } from "react";
import Logo from "../assets/logo-text.png";

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);

   const navLinks = (
    <>
        <li className="cursor-pointer hover:text-primary">Home</li>
        <li className="cursor-pointer hover:text-primary">Technologies</li>
        <li className="cursor-pointer hover:text-primary">Projects</li>
        <li className="cursor-pointer hover:text-primary">About</li>
        <li className="cursor-pointer hover:text-primary">Contact</li>
    </>
); 

    return (
        <nav className="sticky top-0 z-50 bg-base-100 shadow-sm">
            <div className="container mx-auto px-4 py-3 grid grid-cols-3 items-center md:flex md:justify-between">

                <button
                    className="md:hidden text-2xl justify-self-start"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <img
                    src={Logo}
                    alt="Dev Stack"
                    className="hidden md:block"
                />

                <img
                    src={Logo}
                    alt="Dev Stack"
                    className="md:hidden justify-self-center"
                />

                <ul className="hidden md:flex gap-4 items-center">
                    {navLinks}
                </ul>

                <div className="flex gap-2 items-center justify-self-end">
                    <span className="text-xs md:text-sm">Sign In</span>

                    <button className="btn btn-secondary btn-xs md:btn-sm rounded-full">
                        Sign Up
                    </button>
                </div>
            </div>

            {menuOpen && (
                <ul className="md:hidden flex flex-col gap-4 px-6 py-5 bg-base-100 border-t border-base-300">
                    {navLinks}
                </ul>
            )}
        </nav>
    );
};

export default Nav;
