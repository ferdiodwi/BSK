"use client";

import { ChevronDown, Globe, MapPin, Phone } from "lucide-react";
import { bind } from "../lib/bind";
import { toggleLocale, useLocale, type Locale } from "../lib/i18n";
import {
  ariaLabelAttr,
  externalLinkAttrs,
  heroActionId,
  isMainBlock,
  logoSizeProps,
  readBlockCopy,
  readFooterConfig,
  readItemCopy,
  secondBlock,
  secondBlockItems,
  serviceSectionHref,
  sortedItems,
  type LandingBlock,
  type LandingItem,
  type SectionComponentProps,
} from "../lib/helpers";
import { InstagramLogo, TikTokLogo, WhatsAppLogo } from "../ui/BrandLogos";

function FooterLinkItem({
  block,
  item,
  href,
  locale,
}: {
  block: LandingBlock;
  item: LandingItem;
  href: string;
  locale: Locale;
}) {
  void block;
  const lCopy = readItemCopy(item, locale);
  return (
    <li>
      <a
        href={href}
        className="inline-flex min-h-[44px] items-center text-sm text-[#9CA3AF] transition-colors hover:text-[#FF8A5B] md:min-h-[28px]"
      >
        {lCopy.isEn ? <span>{lCopy.labelText}</span> : <span>{bind(item, "title")}</span>}
      </a>
    </li>
  );
}

export function Footer({ section, block }: SectionComponentProps) {
  const locale = useLocale();

  if (!isMainBlock(block)) return null;

  const cfg = readFooterConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const navLinks = sortedItems(block.items);
  const serviceBlock = secondBlock(section);
  const serviceLinks = secondBlockItems(section);

  return (
    <footer className="bsk-dark-section border-t border-white/10 bg-[#090A0D] text-[#F9FAFB]">
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:px-12 xl:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <a
            href={cfg.homeHref}
            {...ariaLabelAttr(cfg.brandAria)}
            className="inline-flex min-h-[44px] items-center gap-3 self-start transition-opacity hover:opacity-90"
          >
            <img
              src={bind(block, "image_url")}
              alt={cfg.logoAlt}
              {...logoSizeProps()}
              loading="lazy"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          <p className="text-sm text-[#A1A1AA]">
            {copy.isEn ? (
              <span>{copy.bodyCopy}</span>
            ) : (
              <span>{bind(block, "description")}</span>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#F9FAFB]">
              {cfg.isEn ? (
                <span>{cfg.colNavTitle}</span>
              ) : (
                <span>{bind(block, "extra.col_nav_title")}</span>
              )}
            </h3>
            <ul className="mt-3 space-y-1 md:mt-4 md:space-y-2.5">
              {navLinks.map((item, idx) => (
                <FooterLinkItem
                  key={idx}
                  block={block}
                  item={item}
                  href={readItemCopy(item, locale).href}
                  locale={locale}
                />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#F9FAFB]">
              {cfg.isEn ? (
                <span>{cfg.colServicesTitle}</span>
              ) : (
                <span>{bind(block, "extra.col_services_title")}</span>
              )}
            </h3>
            <ul className="mt-3 space-y-1 md:mt-4 md:space-y-2.5">
              {serviceBlock &&
                serviceLinks.map((svc, idx) => (
                  <FooterLinkItem
                    key={idx}
                    block={serviceBlock}
                    item={svc}
                    href={serviceSectionHref(svc)}
                    locale={locale}
                  />
                ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#F9FAFB]">
              {cfg.isEn ? (
                <span>{cfg.colContactTitle}</span>
              ) : (
                <span>{bind(block, "extra.col_contact_title")}</span>
              )}
            </h3>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a
                  href={cfg.waDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 text-sm text-[#D1D5DB] transition-colors hover:text-[#6EE7B7]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141518] text-[#FF6B35] transition-colors group-hover:border-[#6EE7B7]/40 group-hover:text-[#6EE7B7]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{bind(block, "extra.whatsapp_display")}</span>
                </a>
              </li>

              <li>
                <a
                  href={cfg.igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 text-sm text-[#D1D5DB] transition-colors hover:text-[#FF8A5B]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141518] text-[#FF6B35] transition-colors group-hover:border-[#FF6B35]/50">
                    <InstagramLogo className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{bind(block, "extra.instagram_user")}</span>
                </a>
              </li>

              <li>
                <a
                  href={cfg.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 text-sm text-[#D1D5DB] transition-colors hover:text-[#FF8A5B]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141518] text-[#FF6B35] transition-colors group-hover:border-[#FF6B35]/50">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {cfg.isEn ? (
                    <span>{cfg.address}</span>
                  ) : (
                    <span>{bind(block, "extra.address")}</span>
                  )}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-start gap-5 lg:col-span-3 lg:items-end">
            <button
              type="button"
              onClick={toggleLocale}
              {...ariaLabelAttr(cfg.langAria)}
              className="inline-flex min-h-[44px] items-center gap-2.5 self-start rounded-xl border border-white/15 bg-[#141518] px-4 py-2 text-xs font-semibold text-[#F9FAFB] transition-colors hover:border-[#FF6B35]/60 lg:self-end"
            >
              <Globe className="h-4 w-4 text-[#FF6B35]" aria-hidden="true" />
              <span>{cfg.langLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={cfg.igUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...ariaLabelAttr(cfg.igAria)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35]"
              >
                <InstagramLogo className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={cfg.tiktokUrl}
                {...externalLinkAttrs(cfg.tiktokUrl)}
                {...ariaLabelAttr(cfg.tiktokAria)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35]"
              >
                <TikTokLogo className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={cfg.waQuickHref}
                target="_blank"
                rel="noopener noreferrer"
                {...ariaLabelAttr(cfg.waAria)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#6EE7B7]/50 hover:text-[#6EE7B7]"
              >
                <WhatsAppLogo className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={cfg.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...ariaLabelAttr(cfg.mapsAria)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9CA3AF]">
            <span>{bind(block, "subtitle")}</span>
            <span> </span>
            {cfg.isEn ? (
              <span>{cfg.copyrightTagline}</span>
            ) : (
              <span>{bind(block, "extra.copyright_tagline")}</span>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[#9CA3AF]">
            <a
              href={heroActionId()}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F9FAFB] md:min-h-[28px]"
            >
              {cfg.isEn ? (
                <span>{cfg.backTopLabel}</span>
              ) : (
                <span>{bind(block, "extra.back_top_label")}</span>
              )}
            </a>
            <a
              href={cfg.waQuickHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FF8A5B] md:min-h-[28px]"
            >
              {cfg.isEn ? (
                <span>{cfg.waChatLabel}</span>
              ) : (
                <span>{bind(block, "extra.wa_chat_label")}</span>
              )}
            </a>
            <a
              href={cfg.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FF8A5B] md:min-h-[28px]"
            >
              {cfg.isEn ? (
                <span>{cfg.mapsRouteLabel}</span>
              ) : (
                <span>{bind(block, "extra.maps_route_label")}</span>
              )}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
