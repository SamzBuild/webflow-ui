import { useState, useEffect } from "react";
import Button from "../ui/Button";
import Navlink from "../ui/Navlink";
import Logo from "../ui/Logo";
import { whatsappLink } from "../data/constants";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  function handleMenu() {
    setIsOpen(!isOpen);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);

    handleScroll(); // Set the right background on initial render
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${isScrolled ? "bg-white" : "bg-transparent"} fixed z-10 w-full md:bg-none md:py-4`}
    >
      <div className="relative mx-auto flex w-full items-center justify-between rounded-md px-4 py-2 md:px-8 lg:px-32 lg:py-4">
        {/* logo */}
        <Logo />

        {/* navlinks deskotop */}
        <nav className="hidden xl:block">
          <Navlink />
        </nav>

        {/* nav CTA */}
        <div className="hidden xl:block">
          <Button
            text="Book A Call"
            className="inline-block px-12 py-6 xl:text-2xl"
            href={whatsappLink()}
          />
        </div>

        {/* Hamburger icon mobile */}
        <div className="xl:hidden">
          <button
            onClick={handleMenu}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              className="h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4 5C3.44772 5 3 5.44772 3 6C3 6.55228 3.44772 7 4 7H20C20.5523 7 21 6.55228 21 6C21 5.44772 20.5523 5 20 5H4ZM7 12C7 11.4477 7.44772 11 8 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H8C7.44772 13 7 12.5523 7 12ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z"
                fill="#000000"
              />
            </svg>
          </button>
        </div>

        {/* menu mobile */}
        {isOpen && (
          <div className="absolute top-14 left-0 w-full border-b border-neutral-500 bg-white px-4 py-6">
            <nav>
              <ul className="font-inter flex flex-col gap-6 text-xl text-black">
                <li onClick={handleMenu}>
                  <a href="#home">Home</a>
                </li>
                <li onClick={handleMenu}>
                  <a href="#pricing">Pricing</a>
                </li>
                <li onClick={handleMenu}>
                  <a href="#works">Recent Works</a>
                </li>
                <li onClick={handleMenu}>
                  <a href="#services">Services</a>
                </li>
              </ul>
              <div className="mt-8">
                <Button
                  text="Book A Call"
                  className="inline-block px-8 py-2"
                  href={whatsappLink()}
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
