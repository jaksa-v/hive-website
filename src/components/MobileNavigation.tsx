import { useEffect, useState } from "react";
import hiveLogo from "../assets/hive-logo-alternative.png";

const navItems = [
  { label: "Naslovna", href: "/" },
  { label: "Aktivnosti", href: "/categories" },
  { label: "Programi", href: "/programs" },
  { label: "O nama", href: "/about" },
  { label: "Kontakt", href: "/contact" },
];

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        data-hive-nav
        className="hive-nav flex md:hidden justify-between items-center fixed top-0 left-0 right-0 z-50 text-white h-[64px] px-[18px]"
      >
        <a href="/" aria-label="HIVE naslovna" className="flex items-center">
          <img className="h-[58px] w-[58px] object-contain" src={hiveLogo.src} alt="Hive logo" />
        </a>
        <button
          onClick={() => setIsOpen(true)}
          className="h-10 w-10 rounded-full border border-white/10 bg-white/[0.05] flex flex-col items-center justify-center gap-[5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02C9BF]"
          aria-label="Otvori meni"
          aria-expanded={isOpen}
        >
          <span className="block h-[1.5px] w-[17px] bg-white"></span>
          <span className="block h-[1.5px] w-[17px] bg-white"></span>
        </button>
      </div>

      <div
        className={`fixed inset-0 bg-black/65 backdrop-blur-sm z-[60] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed top-0 right-0 h-full w-[min(88vw,360px)] bg-[#141719]/95 backdrop-blur-2xl z-[70] border-l border-white/10 transform transition-transform duration-300 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col h-full p-5">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <img className="h-16 w-16 object-contain" src={hiveLogo.src} alt="Hive logo" />
            <button
              onClick={() => setIsOpen(false)}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02C9BF]"
              aria-label="Zatvori meni"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col pt-7 gap-2">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between py-4 px-4 rounded-2xl border transition-all duration-200 ${
                  item.label === "Kontakt"
                    ? "mt-3 bg-[#BF02C9] border-[#BF02C9] text-white"
                    : "border-white/[0.07] bg-white/[0.035] text-white hover:bg-white/[0.07]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-white/40">0{index + 1}</span>
                  <span className="text-[17px] font-semibold">{item.label}</span>
                </span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10 text-sm text-white/45">
            Iskustvo koje gradi tim.
          </div>
        </div>
      </aside>
    </>
  );
}
