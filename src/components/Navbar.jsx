import { React, useEffect, useState } from "react";
import Button from "./Button"
import { Menu, X } from "lucide-react";


const navlink = [
  {"href": "#Home", "label": "Home"},
  {"href": "#About", "label": "About"},  
  {"href": "#Skills", "label": "Skills"},
  {"href": "#Project", "label": "Project"},
  {"href": "#Contact", "label": "Contact"},
];


const Navbar = () => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(()=>{
    const handleScroll = () => {
      isScrolled = window.scrollY > 50 ? setIsScrolled(true) : setIsScrolled(false);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    return (
      <header className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? "glass-strong py-3" : "bg-transparent py-5"}`}>
        <nav className="container mx-auto px-6 flex justify-between">

          {/* LOGO */}
          <div className="text-3xl font-bold">
            <a href="#">PORTFOLIO</a>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-2 glass rounded-full px-2 py-2">
            {navlink.map((link, index) => (
              <li key={index} className="px-4 py-1 rounded-full text-muted-foreground hover:text-white hover:bg-sky-800 transition-all duration-200">
                <a href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* BUTTONS */}
          <div className="hidden lg:block">
            <Button> 
                <a href="#Contact">
                  Contact Me
                </a> 
              </Button>
          </div>

          {/* Mobile Menu Button */}
          <button id="nav-toggle" className="text-2xl md:hidden cursor-pointer" onClick={() => setIsMobileMenuOpen(prev => !prev)}>
            {isMobileMenuOpen ? <X></X> : <Menu></Menu>}
          </button>
        </nav>

        {/* <!-- Mobile Collapse Menu --> */}
        { isMobileMenuOpen &&    
          <div className="container mx-auto px-4 py-6 justify-between">
            <ul id="nav-menu" className="md:hidden flex-col space-y-4 mt-3 glass-strong">
                {navlink.map((link, index) => (
                    <li key={index} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg px-3 py-2 rounded text-muted-foreground hover:text-white hover:bg-sky-800 transition-all duration-200">
                      <a href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
            </ul>
          </div>
        }

      </header>
    );
}

export default Navbar;