"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, Smartphone, X } from "lucide-react";
import { LocalFindById } from "@components/items/Handle";
import { ContactProps } from "@assets/props/PropsConfig";
import Image from "next/image";
import { navLinks } from "@constain/Nav";
import { usePathname } from "next/navigation";
import GoogleTranslate from "./GoogleTranslate";

interface NavbarProps {
  Config: Array<any>;
}

export default function Navbar({ Config }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const ContactData: ContactProps = LocalFindById(Config, "contact");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-2 text-black"
          : `bg-transparent py-4  ${
              pathname === "/" ? "text-white" : "text-black"
            } `
      }`}
    >
      <div className="d:container mx-auto px-4 flex justify-between items-center">
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-primary w-max transition-colors uppercase text-sm font-medium tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="flex-1 d:hidden p:block">
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Logo */}
        <div className="text-2xl font-serif font-bold tracking-widest flex-1 justify-center w-full flex">
          <Link href="/">
            <Image
              src={ContactData?.LogoWebsite}
              width={100}
              height={100}
              alt="logo"
            />
          </Link>
        </div>

        <div className="flex items-center gap-2  flex-1 justify-end">
          <GoogleTranslate />
          <div className=" items-center gap-2 justify-end d:flex p:hidden">
            <Smartphone />
            <Link href={`tel:${ContactData?.Hotline}`}>
              {ContactData?.Hotline}
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white text-dark shadow-lg py-4 flex flex-col items-center space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
