import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import logo from "../assets/LOGO CGC 2.png";
import { FacebookIcon, Instagram, Linkedin } from "lucide-react";
import { FaTiktok } from "react-icons/fa";
import gsaLogo from "../assets/gsaLogo.webp";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";

const AppLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, isPortuguese } = useLanguage();

  // Navigation links with translations
  const navigation = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.projects, href: "/projects" },
    { name: t.nav.sustainability, href: "/sustainability" },
    { name: t.nav.news, href: "/news" },
    { name: t.nav.joshua, href: "/joshua" },
    { name: t.nav.careers, href: "/careers" },
    { name: t.nav.contact, href: "/contact" },
    { name: t.nav.ticket, href: "/ticket", highlight: true },
  ];

  // Social media links
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61575849821508",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@cgc.ao?_t=ZM-8wLhKmeyDuY&_r=1",
    },
    { name: "Instagram", href: "https://www.instagram.com/cgc.ao/" },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/copia-group-of-companies-s-a/?viewAsMember=true",
    },
  ];

  // Recursos/links adicionais with translations
  const resources = [
    { name: t.footer.documentation, href: "#" },
    { name: t.footer.announcements, href: "#" },
    { name: t.footer.reports, href: "#" },
    { name: t.footer.helpCenter, href: "#" },
  ];

  // Monitor scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu and reset scroll on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Check if the current path is active
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar - Visible only on desktop */}

      {/* Header */}
      <header
        className={`mb-10 fixed top-0 w-full ${
          mobileMenuOpen ? "z-20" : "z-40"
        } transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between relative">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 z-20">
              <img
                src={logo}
                alt="CGC Logo"
                className={`transition-all duration-300 ${
                  scrolled ? "h-16 w-auto" : "h-20 w-auto"
                }`}
              />
              <span
                className={`font-bold text-lg md:text-xl transition-colors duration-300 ${
                  scrolled ? "text-gray-900" : "text-white"
                }`}
              >
                <span className="hidden md:inline">
                  Copia Group of Companies, SA
                </span>
                <span className="md:hidden">CGC</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    item.highlight
                      ? scrolled
                        ? "text-white bg-[#dc9859] hover:bg-[#673d1d] shadow-md"
                        : "text-[#673d1d] bg-white hover:bg-gray-100 shadow-md"
                      : isActive(item.href)
                      ? scrolled
                        ? "text-[#dc9859]"
                        : "text-white font-bold"
                      : scrolled
                      ? "text-gray-900 hover:text-[#dc9859]"
                      : "text-white hover:text-gray-200"
                  } ${item.highlight ? "flex items-center ml-2" : ""}`}
                >
                  {item.name}
                  {item.highlight && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="ml-1 h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 14 4 9 9 4"></polyline>
                      <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
                    </svg>
                  )}
                </Link>
              ))}

              {/* Language Switcher */}
              <div className={`ml-2 ${scrolled ? "text-gray-900" : "text-white"}`}>
                <LanguageSwitcher variant="header" />
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden rounded-md p-2 focus:outline-none z-50 ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Open menu</span>
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div
        className={`fixed inset-0 z-30 lg:hidden bg-gray-900 bg-opacity-50 transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      ></div>

      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-sm bg-white overflow-y-auto transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/"
              className="flex items-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img src={logo} alt="CGC Logo" className="h-12 w-auto mr-2" />
              <span className="font-bold text-lg text-gray-900">CGC</span>
            </Link>
            <button
              className="rounded-md p-2 text-gray-500 hover:text-gray-900 focus:outline-none"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Fechar menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-4 py-3 rounded-lg text-base font-medium border-b border-gray-100 last:border-0 ${
                  item.highlight
                    ? "text-white bg-[#dc9859] hover:bg-[#673d1d] shadow-md border-0 my-2 flex items-center"
                    : isActive(item.href)
                    ? "text-[#dc9859]"
                    : "text-gray-900 hover:bg-gray-50"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
                {item.highlight && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-2 h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 14 4 9 9 4"></polyline>
                    <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
                  </svg>
                )}
              </Link>
            ))}
          </nav>

          {/* Language Switcher in Mobile */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-3">{t.languages.selectLanguage}</p>
            <LanguageSwitcher variant="default" className="text-gray-900" />
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex flex-col space-y-3 text-sm text-gray-600">
              <span className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +244 942 051 114
              </span>
              <span className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                info@cgc-angola.com
              </span>
              <span className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Luanda, Angola
              </span>
            </div>

            <div className="mt-6 flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 bg-white-800 rounded-lg flex text-[#dc9859] items-center justify-center  transition-colors duration-300"
                  aria-label={social.name}
                >
                  {social.name === "Facebook" && <FacebookIcon />}
                  {social.name === "TikTok" && <FaTiktok />}
                  {social.name === "Instagram" && <Instagram />}
                  {social.name === "LinkedIn" && <Linkedin />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Newsletter Section */}
      <section className="bg-[#673d1d] text-white py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">{t.footer.newsletter}</h2>
            <p className="text-white/80 mb-8 text-lg">
              {isPortuguese
                ? "Inscreva-se para receber actualizações sobre nossos projectos e iniciativas"
                : "Subscribe to receive updates about our projects and initiatives"}
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder={t.footer.newsletterPlaceholder}
                className="px-4 py-3 rounded-lg flex-grow text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#dc9859]"
                required
              />
              <button
                type="submit"
                className="bg-[#dc9859] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#b37a47] transition-colors flex items-center justify-center gap-2 group"
              >
                {t.footer.subscribe}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1d1d1d] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full"></div>
          <div className="absolute bottom-40 left-10 w-40 h-40 bg-white/5 rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center space-x-3 mb-6">
                <img src={logo} alt="CGC Logo" className="h-24 w-auto" />
                <span className="font-bold text-xl text-white">CGC</span>
              </Link>
              <p className="text-gray-400 mb-8">
                {t.footer.description}
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                    aria-label={social.name}
                  >
                    {social.name === "Facebook" && <FacebookIcon />}
                    {social.name === "TikTok" && <FaTiktok />}
                    {social.name === "Instagram" && <Instagram />}
                    {social.name === "LinkedIn" && <Linkedin />}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-3">
                {navigation.slice(0, 4).map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#dc9859] transition-colors"></span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                {isPortuguese ? "Empresas" : "Company"}
              </h3>
              <ul className="space-y-3">
                {navigation.slice(4, 7).map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#dc9859] transition-colors"></span>
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/ticket"
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#dc9859] transition-colors"></span>
                    Ticket
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                {t.footer.resources}
              </h3>
              <ul className="space-y-3">
                {resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#dc9859] transition-colors"></span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-[#dc9859]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                {t.footer.contact}
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[#dc9859] mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <div>
                    <p className="text-white mb-1">Luanda, Angola</p>
                    <p className="text-sm">
                      Estaleiro Imbondeiro, Distrito Urbano da Samba - Luanda
                      Sul, Gleba GU22 - Zona ZR2B Talatona - Luanda, Angola.
                    </p>
                  </div>
                </li>
                <li className="flex items-center space-x-3 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[#dc9859]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>+244 942 051 114</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[#dc9859]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>info@cgc-angola.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} COPIA Group Companies. {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center justify-center space-x-6 text-sm">
              <Link
                to="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                {isPortuguese ? "Política de Privacidade" : "Privacy Policy"}
              </Link>
              <Link
                to="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                {isPortuguese ? "Termos de Uso" : "Terms of Use"}
              </Link>
              <Link
                to="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Cookies
              </Link>
            </div>

            {/* Enhanced GSA Link */}
            <a
              href="https://gsaplatform.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="group transition-transform duration-300 hover:scale-105"
            >
              <div className="px-3 py-1.5 rounded-full bg-gray-800/80 hover:bg-gray-700/90 transition-all border border-gray-700 hover:border-gray-600 shadow-sm hover:shadow flex items-center gap-2">
                <div className="text-gray-400 group-hover:text-gray-300 text-xs flex items-center">
                  <span>By</span>
                </div>
                <div className="flex items-center gap-1 pl-1 border-l border-gray-600">
                  <img
                    src={gsaLogo}
                    alt="GSA Platform"
                    className="h-3 w-auto object-contain"
                  />
                  <span className="text-xs font-medium text-white group-hover:text-[#fff] transition-colors tracking-wide">
                    GSAPLATFORM
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
