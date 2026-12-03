"use client";

import { ArrowUpRight, Compass, Layers, Wrench } from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale, type Locale } from "../lib/i18n";
import {
  ariaLabelAttr,
  externalLinkAttrs,
  formatStepNumber,
  imgPerfProps,
  isMainBlock,
  readAboutConfig,
  readAboutIconIndex,
  readBlockCopy,
  readItemCopy,
  revealLeft,
  revealRight,
  sortedItems,
  type LandingBlock,
  type LandingItem,
  type SectionComponentProps,
} from "../lib/helpers";
import { InstagramLogo, TikTokLogo, WhatsAppLogo } from "../ui/BrandLogos";

function PillarIcon({ kind }: { kind: 0 | 1 | 2 }) {
  if (kind === 1) {
    return (
      <Wrench
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  if (kind === 2) {
    return (
      <Layers
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  return (
    <Compass
      className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
      aria-hidden="true"
    />
  );
}

function PillarCard({
  block,
  item,
  idx,
  locale,
}: {
  block: LandingBlock;
  item: LandingItem;
  idx: number;
  locale: Locale;
}) {
  void block;
  const pCopy = readItemCopy(item, locale);
  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-[#141518] p-6 transition-colors duration-200 hover:border-[#FF6B35]/45 hover:bg-[#16181D]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-semibold text-[#FF8A5B]">
          {formatStepNumber(idx)}
        </span>
        <PillarIcon kind={readAboutIconIndex(item, idx)} />
      </div>
      <h3 className="mt-5 font-display text-base leading-snug font-bold text-[#F9FAFB] sm:text-lg">
        {pCopy.isEn ? <span>{pCopy.labelText}</span> : <span>{bind(item, "title")}</span>}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
        {pCopy.isEn ? <span>{pCopy.descText}</span> : <span>{bind(item, "description")}</span>}
      </p>
    </div>
  );
}

export function AboutSection({ block }: SectionComponentProps) {
  const locale = useLocale();

  if (!isMainBlock(block)) return null;

  const cfg = readAboutConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const pillars = sortedItems(block.items);

  return (
    <section
      id={cfg.sectionId}
      className="bsk-dark-section relative overflow-x-clip bg-[linear-gradient(to_bottom,#07080A_0%,#0B0C10_22%,#0E1015_100%)] text-[#F9FAFB]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto flex max-w-[1440px] flex-col items-center pt-6"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent via-[#FF6B35]/65 to-transparent" />
        <span className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-8 pb-14 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-28 xl:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div {...revealLeft(0)} className="lg:col-span-5">
            <div className="group mx-auto max-w-[460px] overflow-hidden rounded-2xl border border-white/10 bg-[#141518] shadow-[0_24px_60px_rgba(0,0,0,0.6)] lg:max-w-none">
              <img
                src={bind(block, "image_url")}
                alt={cfg.imageAlt}
                width={960}
                height={1286}
                {...imgPerfProps()}
                className="aspect-[3/4] h-auto w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </div>

          <div {...revealRight(0.08)} className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#FF6B35]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
                {copy.isEn ? <span>{copy.headB}</span> : <span>{bind(block, "subtitle")}</span>}
              </p>
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-[-0.025em] text-[#F9FAFB] sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem]">
              {copy.isEn ? <span>{copy.headA}</span> : <span>{bind(block, "title")}</span>}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              {copy.isEn ? (
                <span>{copy.bodyCopy}</span>
              ) : (
                <span>{bind(block, "description")}</span>
              )}
            </p>

            {pillars.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-9 md:grid-cols-3 md:gap-4">
                {pillars.map((item, idx) => (
                  <PillarCard key={idx} block={block} item={item} idx={idx} locale={locale} />
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:mt-9 sm:flex-row sm:items-center sm:justify-between sm:pt-7">
              <a
                href={cfg.waCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-3.5 font-sans text-xs font-bold tracking-[0.12em] text-[#111216] uppercase transition-colors hover:bg-[#FF6B35] sm:w-auto sm:text-sm"
              >
                {cfg.isEn ? (
                  <span>{cfg.ctaLabel}</span>
                ) : (
                  <span>{bind(block, "extra.cta_label")}</span>
                )}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3">
                <a
                  href={cfg.igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...ariaLabelAttr(cfg.igAria)}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:bg-[#16181D] hover:text-[#FF6B35]"
                >
                  <InstagramLogo className="h-5 w-5" />
                </a>
                <a
                  href={cfg.tiktokUrl}
                  {...externalLinkAttrs(cfg.tiktokUrl)}
                  {...ariaLabelAttr(cfg.tiktokAria)}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:bg-[#16181D] hover:text-[#FF6B35]"
                >
                  <TikTokLogo className="h-5 w-5" />
                </a>
                <a
                  href={cfg.waQuickHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...ariaLabelAttr(cfg.waAria)}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#6EE7B7]/50 hover:bg-[#16181D] hover:text-[#6EE7B7]"
                >
                  <WhatsAppLogo className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
