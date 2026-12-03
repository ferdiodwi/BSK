"use client";

import {
  ArrowRight,
  Cog,
  Compass,
  Cpu,
  Crosshair,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale, type Locale } from "../lib/i18n";
import {
  childBlocks,
  computeCardRevealDelay,
  formatStepNumber,
  isMainBlock,
  readBlockCopy,
  readItemCopy,
  readServiceCard,
  readServiceConfig,
  revealUp,
  serviceArticleClass,
  serviceCtaClass,
  serviceDescClass,
  serviceHeadingClass,
  type LandingBlock,
  type LandingItem,
  type SectionComponentProps,
} from "../lib/helpers";

function ServiceIcon({ kindIdx }: { kindIdx: number }) {
  if (kindIdx === 1) {
    return (
      <Layers
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  if (kindIdx === 2) {
    return (
      <Crosshair
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  if (kindIdx === 3) {
    return (
      <Cog
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  if (kindIdx === 4) {
    return (
      <Cpu
        className="h-5 w-5 text-[#9CA3AF] transition-colors group-hover:text-[#FF6B35]"
        aria-hidden="true"
      />
    );
  }
  if (kindIdx === 5) {
    return (
      <ShieldCheck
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

function ServiceTagPill({
  block,
  item,
  locale,
}: {
  block: LandingBlock;
  item: LandingItem;
  locale: Locale;
}) {
  void block;
  const tagCopy = readItemCopy(item, locale);
  return (
    <span className="rounded-full border border-white/10 bg-[#1A1C22]/85 px-3.5 py-1.5 text-xs font-medium text-[#D1D5DB]">
      {tagCopy.isEn ? <span>{tagCopy.labelText}</span> : <span>{bind(item, "title")}</span>}
    </span>
  );
}

export function ServicePackages({ section, block }: SectionComponentProps) {
  const locale = useLocale();

  if (!isMainBlock(block)) return null;

  const cfg = readServiceConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const services = childBlocks(section);

  return (
    <section
      id={cfg.sectionId}
      className="bsk-dark-section relative overflow-x-clip bg-[linear-gradient(to_bottom,#0E1015_0%,#0B0C10_22%,#090A0D_100%)] text-[#F9FAFB]"
    >
      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-[1440px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-14">
        <div {...revealUp(0)} className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#FF6B35]" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
              {copy.isEn ? <span>{copy.headB}</span> : <span>{bind(block, "subtitle")}</span>}
            </p>
          </div>
          <h2 className="mt-4 font-display text-[2.15rem] leading-[1.04] font-bold tracking-[-0.025em] text-[#F9FAFB] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]">
            <span className="block">
              {copy.isEn ? <span>{copy.headA}</span> : <span>{bind(block, "title")}</span>}
            </span>
            <span className="block">
              {cfg.isEn ? (
                <span>{cfg.lineTwo}</span>
              ) : (
                <span>{bind(block, "extra.title_line2")}</span>
              )}
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((svcBlock, idx) => {
            const card = readServiceCard(svcBlock, cfg.whatsappNumber, locale);
            return (
              <article
                key={card.key}
                {...revealUp(computeCardRevealDelay(idx))}
                className={serviceArticleClass(card.isWide)}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-[#FF8A5B]">
                      {formatStepNumber(idx)}
                    </span>
                    <ServiceIcon kindIdx={card.iconIdx} />
                  </div>

                  <h3 className={serviceHeadingClass(card.isWide)}>
                    {card.isEn ? (
                      <span>{card.titleText}</span>
                    ) : (
                      <span>{bind(svcBlock, "title")}</span>
                    )}
                  </h3>
                  <p className={serviceDescClass(card.isWide)}>
                    {card.isEn ? (
                      <span>{card.descText}</span>
                    ) : (
                      <span>{bind(svcBlock, "description")}</span>
                    )}
                  </p>
                </div>

                <div className="mt-auto pt-6 sm:pt-8">
                  {card.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {card.tags.map((item, tIdx) => (
                        <ServiceTagPill
                          key={tIdx}
                          block={svcBlock}
                          item={item}
                          locale={locale}
                        />
                      ))}
                    </div>
                  )}

                  <a
                    href={card.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={serviceCtaClass(card.isWide)}
                  >
                    {card.isEn ? (
                      <span>{card.ctaText}</span>
                    ) : (
                      <span>{bind(svcBlock, "subtitle")}</span>
                    )}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
