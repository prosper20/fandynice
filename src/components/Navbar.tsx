"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import useLogout from "./SignOut";
import { useUserContext } from "@/context/userContext";

interface NavLink {
  href: string;
  label: string;
  current?: boolean;
}

const navLinks: NavLink[] = [
  { href: "/#", label: "Home", current: true },
  { href: "/#", label: "About" },
  { href: "/#", label: "Services" },
  { href: "/#", label: "Contact" },
  { href: "/#", label: "Learn More" },
];

const navSubLinks: NavLink[] = [{ href: "/profile", label: "Profile", current: true }];

const Navbar: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { userData, managerData, customerData, setUserData, setCustomerData, setManagerData } = useUserContext();

  const manager = Array.isArray(managerData) ? managerData.find((m) => m.user === userData.id) : null;
  const customer = Array.isArray(customerData) ? customerData.find((c) => c.user === userData.id) : null;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoutMutation = useLogout();
  const handleLogout = () => logoutMutation.mutate();

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);
  const toggleNav = () => setIsNavOpen((prev) => !prev);

  const isCustomer = Array.isArray(customerData) && customerData.some((c) => c.user === userData.id);
  const isManager = Array.isArray(managerData) && managerData.some((m) => m.user === userData.id);

  return (
    <nav
      className={`bg-white border-b border-gray-200 dark:bg-gray-900 sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? "py-4 shadow-lg" : "py-4 shadow-none"
      }`}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img src="/fandy-logo.png" alt="Fandynice Logo" className="h-8 w-8" />
          <span className="text-xl md:text-2xl font-semibold dark:text-white uppercase">Fandynice</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center space-x-2 md:space-x-3 md:order-2">
          {/* Book button desktop */}
          <Link
            href="/book-consultation"
            className="hidden md:block py-2 px-4 text-sm md:text-base font-semibold rounded-md bg-black text-white hover:bg-gray-900 transition"
          >
            Learn More
          </Link>

          {userData?.id ? (
            <div className="relative">
              <button
                type="button"
                className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                onClick={toggleDropdown}
              >
                <Image
                  className="w-8 h-8 object-cover rounded-full"
                  src={
                    manager?.image || customer?.image || "/image/profi.png"
                  }
                  alt="user photo"
                  width={32}
                  height={32}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-48 bg-white rounded-lg shadow-lg dark:bg-gray-700">
                  <div className="px-4 py-3">
                    <span className="block text-sm text-gray-900 dark:text-white">
                      {userData.first_name} {userData.last_name}
                    </span>
                    <span className="block text-sm text-gray-500 truncate dark:text-gray-400">
                      {userData.email}
                    </span>
                  </div>
                  <ul className="py-2">
                    {navSubLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={isManager ? "/managerDashboard" : isCustomer ? "/customerDashboard" : "/userType"}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : null}

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:ring-2 focus:ring-gray-200 dark:text-gray-400"
            onClick={toggleNav}
          >
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out ${
            isNavOpen ? "translate-x-0" : "translate-x-full"
          } md:hidden`}
        >
          {/* Close button */}
          <button
            onClick={toggleNav}
            className="absolute top-4 right-4 p-2 rounded-md text-gray-500 hover:text-gray-700"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Nav links */}
          <div className="mt-16 p-6 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={toggleNav}
                className="block text-gray-900 text-lg font-medium hover:text-blue-700 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex md:space-x-8 md:order-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                link.current
                  ? "text-blue-700"
                  : "text-gray-700 hover:text-blue-700 dark:text-gray-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
