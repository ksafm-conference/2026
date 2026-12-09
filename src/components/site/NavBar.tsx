"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/nav";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

export default function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null); // 데스크톱 드롭다운 열림 인덱스
  const navRef = useRef<HTMLElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  const closeWithDelay = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenIdx(null), 150); // 150ms 지연 닫힘 (브리지 효과)
  };
  const openMenu = (i: number) => {
    clearCloseTimer();
    setOpenIdx(i);
  };

  // 라우트가 바뀌면 모두 닫기
  useEffect(() => {
    const id = window.setTimeout(() => {
      setOpenIdx(null);
      setMobileOpen(false);
    }, 0);

    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeMobileMenu = () => {
      setOpenIdx(null);
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeMobileMenu);
    return () => desktop.removeEventListener("change", closeMobileMenu);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousRootOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [mobileOpen]);

  // 바깥 클릭 시 닫기
  useEffect(() => {
    function onDocPointerDown(e: PointerEvent) {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target as Node)) {
        setOpenIdx(null);
        setMobileOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpenIdx(null);
      setMobileOpen(false);
      if (mobileOpen) mobileToggleRef.current?.focus();
    }
    document.addEventListener("pointerdown", onDocPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onDocPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-indigo-100 bg-white/95 backdrop-blur"
    >
      <div
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16"
      >
        <Link
          href="/"
          className="min-w-0 whitespace-nowrap text-sm font-bold tracking-tight min-[360px]:text-base sm:text-lg xl:text-xl"
          aria-label="KSAFM"
        >
          한국농림기상학회 학술대회
        </Link>

        {/* 데스크톱 네비 */}
        <nav
          className="hidden h-full shrink-0 items-center gap-2 xl:flex"
          aria-label="주 메뉴"
        >
          {nav.map((item, i) => {
            if ("href" in item) {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex h-full items-center whitespace-nowrap px-2 text-base font-medium ${
                    active ? "text-indigo-700" : "text-gray-700 hover:text-indigo-700"
                  }`}
                  onClick={() => setOpenIdx(null)}
                >
                  {item.label}
                </Link>
              );
            }

            // 드롭다운 (호버 열림 + 지연 닫힘 + 롤다운 애니메이션)
            const isOpen = openIdx === i;
            return (
              <div
                key={item.label}
                className="relative h-full"
                onMouseEnter={() => openMenu(i)}
                onMouseLeave={closeWithDelay}
              >
                <button
                  type="button"
                  className={`inline-flex h-full items-center gap-1 whitespace-nowrap px-2 text-base font-medium ${
                    isOpen ? "text-indigo-700" : "text-gray-700 hover:text-indigo-700"
                  }`}
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  onClick={() => (isOpen ? setOpenIdx(null) : openMenu(i))}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setOpenIdx(null);
                  }}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                {/* 상위 메뉴 중앙에 맞추고, 위쪽 패딩으로 마우스 이동 구간을 연결합니다. */}
                <div
                  className={`absolute left-1/2 top-full z-50 w-48 -translate-x-1/2 overflow-hidden pt-1.5 [transform-origin:top] transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "max-h-80 opacity-100 translate-y-0 pointer-events-auto"
                      : "max-h-0 opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                  onMouseEnter={clearCloseTimer}
                  onMouseLeave={closeWithDelay}
                  role="menu"
                  inert={!isOpen}
                >
                  <div className="rounded-xl border border-indigo-100 bg-white p-1.5 shadow-lg shadow-indigo-950/10">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`block rounded-lg px-3 py-1.5 text-center text-base hover:bg-indigo-50 ${
                          pathname === sub.href
                            ? "bg-indigo-50 font-semibold text-indigo-700"
                            : "text-gray-700"
                        }`}
                        onClick={() => setOpenIdx(null)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* 모바일 토글 버튼 */}
        <Button
          ref={mobileToggleRef}
          variant="outline"
          size="icon"
          className="h-11 w-11 shrink-0 rounded-xl border-indigo-100 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800 xl:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* 모바일 메뉴 */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="모바일 주 메뉴"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem-1px)] overflow-y-auto overscroll-contain border-t border-indigo-100 bg-white shadow-lg shadow-indigo-950/10 sm:max-h-[calc(100dvh-4rem-1px)] xl:hidden"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="mx-auto grid max-w-6xl gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:grid-cols-2">
            {nav.map((item) => {
              if ("href" in item) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex min-h-12 items-center rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      pathname === item.href
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-indigo-100 bg-indigo-50/50 text-indigo-950 hover:bg-indigo-100"
                    }`}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <div key={item.label} className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-2">
                  <div className="px-3 pt-2 pb-1 text-sm font-semibold text-indigo-950">
                    {item.label}
                  </div>
                  {item.items.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className={`block rounded-lg px-3 py-3 text-sm transition-colors ${
                        pathname === sub.href
                          ? "bg-indigo-600 font-semibold text-white"
                          : "text-gray-700 hover:bg-white hover:text-indigo-700"
                      }`}
                      aria-current={pathname === sub.href ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
