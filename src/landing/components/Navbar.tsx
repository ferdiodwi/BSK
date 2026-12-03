"use client";

import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { bind } from "../lib/bind";
import { toggleLocale, useLocale } from "../lib/i18n";
import {
  ariaCurrentAttr,
  ariaLabelAttr,
  attachKeydown,
  attachWindowScroll,
  desktopNavLinkClass,
  expandedControlsAttrs,
  externalLinkAttrs,
  headerBarClass,
  isEscapeKey,
  isMainBlock,
  logoSizeProps,
  mobileDrawerAttrs,
  mobileNavLinkClass,
  observeActiveSection,
  readItemCopy,
  readNavConfig,
  sortedItems,
  type LandingBlock,
  type LandingItem,
  type SectionComponentProps,
} from "../lib/helpers";
import { WhatsAppLogo } from "../ui/BrandLogos";

function NavItemLink({
  block,
  item,
  activeHash,
  mobile,
  onSelect,
}: {
  block: LandingBlock;
  item: LandingItem;
  activeHash: string;
  mobile?: boolean;
  onSelect?: () => void;
}) {
  void block;
  const locale = useLocale();
  const copy = readItemCopy(item, locale);
  const isActive = !copy.isExternal && activeHash === copy.href;

  return (
    <a
      href={copy.href}
      {...externalLinkAttrs(copy.href)}
      {...(!mobile ? ariaCurrentAttr(isActive) : {})}
      onClick={onSelect}
      className={mobile ? mobileNavLinkClass(isActive) : desktopNavLinkClass(isActive)}
    >
      {copy.isEn ? <span>{copy.labelText}</span> : <span>{bind(item, "title")}</span>}
      {isActive && !mobile && (
        <span
          aria-hidden="true"
          className="absolute right-1 bottom-2 left-1 h-[2px] rounded-full bg-[#FF6B35]"
        />
      )}
      {isActive && mobile && (
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
      )}
    </a>
  );
}

export function Navbar({ block }: SectionComponentProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#hero");
  const locale = useLocale();

  useEffect(() => {
    return attachWindowScroll(28, setScrolled);
  }, []);

  useEffect(() => {
    return observeActiveSection(block.items ?? [], setActiveHash);
  }, [block.items]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    return attachKeydown((key) => {
      if (isEscapeKey(key)) setMobileMenuOpen(false);
    });
  }, [mobileMenuOpen]);

  if (!isMainBlock(block)) return null;

  const cfg = readNavConfig(block, locale, mobileMenuOpen);
  const links = sortedItems(block.items);

  return (
    <header className={headerBarClass(scrolled)}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12 xl:px-14">
        <a
          href={cfg.homeHref}
          {...ariaLabelAttr(cfg.homeAria)}
          className="flex min-h-[44px] shrink-0 items-center transition-transform hover:scale-[1.02]"
        >
          <img
            src={bind(block, "image_url")}
            alt={cfg.logoAlt}
            {...logoSizeProps()}
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        <nav {...ariaLabelAttr(cfg.navAria)} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((item, idx) => (
            <NavItemLink key={idx} block={block} item={item} activeHash={activeHash} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            {...ariaLabelAttr(cfg.langAria)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#141518]/80 px-3 font-mono text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase transition-colors hover:border-[#FF6B35]/50 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-[#FF6B35]" aria-hidden="true" />
            <span>{cfg.localeBadge}</span>
          </button>

          <a
            href={cfg.waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[42px] items-center gap-2 rounded-xl border border-[#FF6B35]/60 bg-[#141518]/80 px-4 py-2 font-sans text-xs font-bold tracking-[0.1em] whitespace-nowrap text-[#FF8A5B] uppercase backdrop-blur-sm transition-colors hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#111216] md:inline-flex"
          >
            <WhatsAppLogo className="h-3.5 w-3.5" aria-hidden="true" />
            {cfg.isEn ? <span>{cfg.ctaLabel}</span> : <span>{bind(block, "subtitle")}</span>}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            {...expandedControlsAttrs(mobileMenuOpen, mobileDrawerAttrs(cfg.mobileNavAria).id)}
            {...ariaLabelAttr(cfg.menuAria)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#141518]/90 px-3.5 text-xs font-bold text-white uppercase transition-colors hover:border-[#FF6B35]/60 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            {cfg.isEn ? (
              <span className="text-[11px] font-semibold tracking-wider">{cfg.menuLabel}</span>
            ) : (
              <span className="text-[11px] font-semibold tracking-wider">
                {bind(block, "extra.menu_label")}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          {...mobileDrawerAttrs(cfg.mobileNavAria)}
          className="border-t border-white/10 bg-[#0B0C10]/95 px-5 py-4 shadow-2xl backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((item, idx) => (
              <NavItemLink
                key={idx}
                block={block}
                item={item}
                activeHash={activeHash}
                mobile
                onSelect={() => setMobileMenuOpen(false)}
              />
            ))}
            <a
              href={cfg.waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B35] px-4 text-xs font-bold tracking-[0.12em] text-[#111216] uppercase transition-colors hover:bg-white"
            >
              <WhatsAppLogo className="h-4 w-4" aria-hidden="true" />
              {cfg.isEn ? <span>{cfg.ctaLabel}</span> : <span>{bind(block, "subtitle")}</span>}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
