"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { publishedServiceGroups, publishedCustomizationItems, publishedCompanyDropdownItems } from "@/lib/navigation";
import HeaderSearch from "@/components/search/HeaderSearch";
import { QuoteButton } from "@/components/contact/QuoteButton";
import { useLocale } from "@/contexts/LocaleContext";

function ServicesMegaMenu({
  open,
  onMouseEnter,
  onMouseLeave,
  children,
}: {
  open: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      id="services-mega-menu"
      className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-slate-200 bg-white shadow-xl shadow-slate-900/10"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(220px,0.95fr)_3fr] gap-10 px-8 py-10 xl:gap-14 xl:py-12">
        {children}
      </div>
    </div>
  );
}

function DropdownPanel({
  open,
  align = "left",
  children,
}: {
  open: boolean;
  align?: "left" | "center";
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      className={`absolute top-full pt-2 before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] ${
        align === "center" ? "left-1/2 -translate-x-1/2" : "left-0"
      }`}
    >
      <div className="w-48 rounded-lg border border-slate-200 bg-white py-2 shadow-xl">
        {children}
      </div>
    </div>
  );
}

export default function Header() {
  const { t, localizePath } = useLocale();
  const [megaOpen, setMegaOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const megaCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMegaMenu = () => {
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    setMegaOpen(true);
  };

  const closeMegaMenu = () => {
    megaCloseTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  useEffect(() => {
    return () => {
      if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        servicesButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [megaOpen]);

  const companyLinks = publishedCompanyDropdownItems;
  const navLinkClass =
    "rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900";
  const mobileLinkClass =
    "block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-amber-600";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
        <Link href={localizePath("/")} className="shrink-0">
          <Image
            src="/brand/suhucustom-logo-header.png"
            alt="Suhu Custom"
            width={896}
            height={278}
            className="h-12 w-auto"
            priority
          />
        </Link>

        <div className="relative z-20 hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
          <Link href={localizePath("/")} className={navLinkClass}>
            {t("nav.home", "Home")}
          </Link>

          <div
            className="relative"
            ref={servicesRef}
            onMouseEnter={openMegaMenu}
            onMouseLeave={closeMegaMenu}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
            }}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-mega-menu"
              onClick={() => {
                if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
                setMegaOpen((open) => !open);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  openMegaMenu();
                }
              }}
              className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${megaOpen ? "bg-amber-50 text-amber-800" : "text-slate-600 hover:bg-amber-50 hover:text-amber-800"}`}
            >
              {t("nav.services", "Services")}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <ServicesMegaMenu open={megaOpen} onMouseEnter={openMegaMenu} onMouseLeave={closeMegaMenu}>
              <div className="flex flex-col items-start bg-amber-50/80 p-6 xl:p-7">
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                  {t("nav.servicesIntro.title", "Our Services")}
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-600">
                  {t("nav.servicesIntro.description", "Custom apparel manufacturing for your brand, from everyday essentials to specialized products.")}
                </p>
                <a
                  href="https://www.suhucustom.com/contact-us/"
                  onClick={() => setMegaOpen(false)}
                  className="mt-8 inline-flex rounded-full bg-amber-500 px-6 py-3 text-base font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
                >
                  {t("nav.servicesIntro.quote", "Get A Quote")}
                </a>
              </div>
              <div className="grid grid-cols-4 gap-x-6 xl:gap-x-8">
                {publishedServiceGroups.map((group) => (
                  <div key={group.titleEn} className="min-w-0">
                    <h3 className="min-h-12 text-sm font-semibold leading-6 text-amber-800">
                      {t(`nav.group.${group.titleEn}`, group.titleEn)}
                    </h3>
                    <ul className="mt-3">
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={localizePath(`/services/${item.slug}`)}
                            onClick={() => setMegaOpen(false)}
                            className="flex min-h-16 items-center border-b border-slate-200 px-2 py-4 text-base leading-6 text-slate-700 transition-colors hover:bg-amber-50 hover:text-amber-800 focus-visible:bg-amber-50 focus-visible:outline-2 focus-visible:outline-amber-600"
                          >
                            {t(`nav.service.${item.slug}`, item.nameEn)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ServicesMegaMenu>
          </div>

          {publishedCustomizationItems.length > 0 && (
          <div
            className="relative"
            onMouseEnter={() => setCustomOpen(true)}
            onMouseLeave={() => setCustomOpen(false)}
          >
            <button className={`flex items-center gap-1 ${navLinkClass}`}>
              {t("nav.customization", "Customization")}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <DropdownPanel open={customOpen}>
              {publishedCustomizationItems.map((item) => (
                <Link
                  key={item.slug}
                  href={localizePath(`/customization/${item.slug}`)}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-amber-600"
                >
                  {t(`nav.custom.${item.slug}`, item.nameEn)}
                </Link>
              ))}
            </DropdownPanel>
          </div>
          )}

          <div
            className="relative"
            onMouseEnter={() => setBlogOpen(true)}
            onMouseLeave={() => setBlogOpen(false)}
          >
            <button className={`flex items-center gap-1 ${navLinkClass}`}>
              {t("nav.blog", "Blog")}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <DropdownPanel open={blogOpen}>
              <Link
                href={localizePath("/blog")}
                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-amber-600"
              >
                {t("nav.allPosts", "All Posts")}
              </Link>
            </DropdownPanel>
          </div>

          {companyLinks.length > 0 && (
          <div
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setCompanyOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setCompanyOpen(false);
                event.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button type="button" aria-expanded={companyOpen} onClick={() => setCompanyOpen((open) => !open)} className={`flex items-center gap-1 ${navLinkClass}`}>
              {t("nav.company", "Company")}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <DropdownPanel open={companyOpen}>
              {companyLinks.map((item) => (
                <Link
                  key={item.href}
                  onClick={() => setCompanyOpen(false)}
                  href={localizePath(item.href)}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-amber-600"
                >
                  {t(`nav.company.${item.href}`, item.label)}
                </Link>
              ))}
            </DropdownPanel>
          </div>
          )}
        </div>

        <div className="relative z-10 ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <QuoteButton
            title={t("nav.requestQuote", "Request a Custom Quote")}
            className="hidden whitespace-nowrap rounded-full bg-amber-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-amber-600 lg:inline-flex"
          >
            {t("nav.requestQuote", "Request a Custom Quote")}
          </QuoteButton>
          <HeaderSearch />
          <button
            type="button"
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1">
            <Link href={localizePath("/")} className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              {t("nav.home", "Home")}
            </Link>
            <details>
              <summary className={`${mobileLinkClass} cursor-pointer`}>{t("nav.services", "Services")}</summary>
              <div className="my-2 space-y-1 border-l-2 border-amber-200 pl-3">
                {publishedServiceGroups.map((group) => (
                  <details key={group.titleEn}>
                    <summary className="cursor-pointer rounded-md px-3 py-3 text-sm font-semibold text-amber-800 hover:bg-amber-50">
                      {t(`nav.group.${group.titleEn}`, group.titleEn)}
                    </summary>
                    {group.items.map((item) => (
                      <Link
                        key={item.slug}
                        href={localizePath(`/services/${item.slug}`)}
                        className="block border-b border-slate-100 py-3 pl-6 pr-3 text-base text-slate-600 hover:bg-amber-50 hover:text-amber-800"
                        onClick={() => setMobileOpen(false)}
                      >
                        {t(`nav.service.${item.slug}`, item.nameEn)}
                      </Link>
                    ))}
                  </details>
                ))}
                <a href="https://www.suhucustom.com/contact-us/" onClick={() => setMobileOpen(false)} className="my-3 inline-flex rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400">
                  {t("nav.servicesIntro.quote", "Get A Quote")}
                </a>
              </div>
            </details>
            {publishedCustomizationItems.length > 0 && (
              <>
                <Link
                  href={localizePath("/customization")}
                  className={mobileLinkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  {t("nav.customization", "Customization")}
                </Link>
                {publishedCustomizationItems.map((item) => (
                  <Link
                    key={item.slug}
                    href={localizePath(`/customization/${item.slug}`)}
                    className="block rounded-md py-1.5 pl-6 pr-3 text-sm text-slate-600 hover:text-amber-600"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t(`nav.custom.${item.slug}`, item.nameEn)}
                  </Link>
                ))}
              </>
            )}
            <Link href={localizePath("/blog")} className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              {t("nav.blog", "Blog")}
            </Link>
            <details className="group">
              <summary className={`${mobileLinkClass} cursor-pointer`}>
                {t("nav.company", "Company")}
              </summary>
              <div className="pl-4">
                {companyLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={localizePath(item.href)}
                    className={mobileLinkClass}
                    onClick={() => setMobileOpen(false)}
                  >
                    {t(`nav.company.${item.href}`, item.label)}
                  </Link>
                ))}
              </div>
            </details>
            <Link href={localizePath("/contact-us")} className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
              {t("nav.contact", "Contact Us")}
            </Link>
            <QuoteButton
              title={t("nav.requestQuote", "Request a Custom Quote")}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-4 py-2.5 text-sm font-medium text-white"
            >
              {t("nav.requestQuote", "Request a Custom Quote")}
            </QuoteButton>
          </div>
        </div>
      )}
    </header>
  );
}
