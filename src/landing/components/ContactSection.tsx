"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale, type Locale } from "../lib/i18n";
import {
  buildContactWhatsAppUrl,
  contactBikeInputProps,
  contactBikeLabelProps,
  contactNameInputProps,
  contactNameLabelProps,
  contactNotesLabelProps,
  contactNotesTextareaProps,
  contactTopicLabelProps,
  contactTopicSelectProps,
  externalLinkAttrs,
  formatNotesCounter,
  iframePerfProps,
  isMainBlock,
  openExternalWindow,
  readBlockCopy,
  readContactConfig,
  readItemCopy,
  revealUp,
  secondBlockItems,
  sortedItems,
  type LandingBlock,
  type LandingItem,
  type SectionComponentProps,
} from "../lib/helpers";
import { InstagramLogo, TikTokLogo, WhatsAppLogo } from "../ui/BrandLogos";

function ChannelHighlightCard({
  block,
  item,
  locale,
}: {
  block: LandingBlock;
  item: LandingItem;
  locale: Locale;
}) {
  void block;
  const hCopy = readItemCopy(item, locale);
  return (
    <div>
      <h3 className="font-display text-sm font-bold text-[#F9FAFB]">
        {hCopy.isEn ? <span>{hCopy.labelText}</span> : <span>{bind(item, "title")}</span>}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
        {hCopy.isEn ? <span>{hCopy.descText}</span> : <span>{bind(item, "description")}</span>}
      </p>
    </div>
  );
}

export function ContactSection({ section, block }: SectionComponentProps) {
  const locale = useLocale();
  const topics = secondBlockItems(section);
  const firstTopicCopy = topics[0] ? readItemCopy(topics[0], locale) : null;
  const defaultTopic = firstTopicCopy?.rawLabel ?? "";

  const [name, setName] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [topic, setTopic] = useState(defaultTopic);
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  if (!isMainBlock(block)) return null;

  const cfg = readContactConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const highlights = sortedItems(block.items);
  const activeTopic = topic || defaultTopic;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildContactWhatsAppUrl(
      cfg.whatsappNumber,
      name,
      bikeModel,
      activeTopic,
      notes,
      locale,
    );
    setSubmittedUrl(url);
    openExternalWindow(url);
  };

  return (
    <section
      id={cfg.sectionId}
      className="bsk-dark-section relative overflow-x-clip bg-[linear-gradient(to_bottom,#090A0D_0%,#0B0D12_55%,#090A0D_100%)] text-[#F9FAFB]"
    >
      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-[1440px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div {...revealUp(0)} className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#FF6B35]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
                {copy.isEn ? <span>{copy.headB}</span> : <span>{bind(block, "subtitle")}</span>}
              </p>
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[1.04] font-bold tracking-[-0.025em] text-[#F9FAFB] sm:text-5xl lg:text-[3.5rem]">
              {copy.isEn ? <span>{copy.headA}</span> : <span>{bind(block, "title")}</span>}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB]">
              {copy.isEn ? (
                <span>{copy.bodyCopy}</span>
              ) : (
                <span>{bind(block, "description")}</span>
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={cfg.whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#141518] px-4 py-2.5 text-sm font-medium text-[#F9FAFB] transition-colors hover:border-[#6EE7B7]/60 hover:text-[#6EE7B7]"
              >
                <WhatsAppLogo className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                <span>{bind(block, "extra.whatsapp_display")}</span>
              </a>

              <a
                href={cfg.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-[#141518] px-4 py-2.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF8A5B]"
              >
                <InstagramLogo className="h-4 w-4" aria-hidden="true" />
                <span>{bind(block, "extra.instagram_user")}</span>
              </a>

              <a
                href={cfg.tiktokUrl}
                {...externalLinkAttrs(cfg.tiktokUrl)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-[#141518] px-4 py-2.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF8A5B]"
              >
                <TikTokLogo className="h-4 w-4" aria-hidden="true" />
                {cfg.isEn ? (
                  <span>{cfg.tiktokLabel}</span>
                ) : (
                  <span>{bind(block, "extra.tiktok_label")}</span>
                )}
              </a>
            </div>

            {highlights.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                {highlights.map((item, idx) => (
                  <ChannelHighlightCard key={idx} block={block} item={item} locale={locale} />
                ))}
              </div>
            )}
          </div>

          <div {...revealUp(0.08)} className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#141518] p-6 shadow-2xl sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-[#F9FAFB]">
                {cfg.isEn ? (
                  <span>{cfg.formTitle}</span>
                ) : (
                  <span>{bind(block, "extra.form_title")}</span>
                )}
              </h3>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">
                {cfg.isEn ? (
                  <span>{cfg.formSubtitle}</span>
                ) : (
                  <span>{bind(block, "extra.form_subtitle")}</span>
                )}
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      {...contactNameLabelProps()}
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                    >
                      {cfg.isEn ? (
                        <span>{cfg.nameLabel}</span>
                      ) : (
                        <span>{bind(block, "extra.name_label")}</span>
                      )}
                    </label>
                    <input
                      {...contactNameInputProps(cfg.namePlaceholder)}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      {...contactBikeLabelProps()}
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                    >
                      {cfg.isEn ? (
                        <span>{cfg.bikeLabel}</span>
                      ) : (
                        <span>{bind(block, "extra.bike_label")}</span>
                      )}
                    </label>
                    <input
                      {...contactBikeInputProps(cfg.bikePlaceholder)}
                      value={bikeModel}
                      onChange={(e) => setBikeModel(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label
                    {...contactTopicLabelProps()}
                    className="block font-mono text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                  >
                    {cfg.isEn ? (
                      <span>{cfg.topicLabel}</span>
                    ) : (
                      <span>{bind(block, "extra.topic_label")}</span>
                    )}
                  </label>
                  <select
                    {...contactTopicSelectProps()}
                    value={activeTopic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    {topics.map((optItem, idx) => {
                      const optCopy = readItemCopy(optItem, locale);
                      return (
                        <option key={idx} value={optCopy.rawLabel}>
                          {optCopy.labelText}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      {...contactNotesLabelProps()}
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                    >
                      {cfg.isEn ? (
                        <span>{cfg.notesLabel}</span>
                      ) : (
                        <span>{bind(block, "extra.notes_label")}</span>
                      )}
                    </label>
                    <span className="font-mono text-[11px] text-[#9CA3AF]">
                      {formatNotesCounter(notes.length)}
                    </span>
                  </div>
                  <textarea
                    {...contactNotesTextareaProps(cfg.notesPlaceholder)}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B35] px-6 py-3 font-sans text-xs font-bold tracking-[0.1em] text-[#111216] uppercase transition-colors hover:bg-white sm:text-sm"
                >
                  <WhatsAppLogo className="h-4 w-4" aria-hidden="true" />
                  {cfg.isEn ? (
                    <span>{cfg.submitLabel}</span>
                  ) : (
                    <span>{bind(block, "extra.submit_label")}</span>
                  )}
                </button>

                {submittedUrl && (
                  <p className="text-center text-xs text-[#D1D5DB]">
                    <span>{cfg.readyPrefix}</span>
                    <span> </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#FF8A5B] underline hover:text-white"
                    >
                      {cfg.openWaLabel}
                    </a>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div
          {...revealUp(0.1)}
          className="mt-16 grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-14 sm:mt-20 sm:pt-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141518] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              <iframe
                {...iframePerfProps(cfg.mapIframeTitle)}
                src={cfg.mapsEmbedUrl}
                width={600}
                height={450}
                className="block h-[280px] w-full border-0 sm:h-[380px] lg:h-[420px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#FF6B35]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
                {cfg.isEn ? (
                  <span>{cfg.locationEyebrow}</span>
                ) : (
                  <span>{bind(block, "extra.location_eyebrow")}</span>
                )}
              </p>
            </div>

            <h3 className="mt-4 font-display text-3xl leading-[1.08] font-bold tracking-[-0.02em] text-[#F9FAFB] sm:text-4xl lg:text-[2.75rem]">
              {cfg.isEn ? (
                <span>{cfg.locationTitle}</span>
              ) : (
                <span>{bind(block, "extra.location_title")}</span>
              )}
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
              {cfg.isEn ? (
                <span>{cfg.locationDesc}</span>
              ) : (
                <span>{bind(block, "extra.location_desc")}</span>
              )}
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/[0.08] bg-[#141518] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
                    {cfg.isEn ? (
                      <span>{cfg.pinLabel}</span>
                    ) : (
                      <span>{bind(block, "extra.pin_label")}</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F9FAFB]">
                    <span>{bind(block, "extra.address")}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/[0.08] pt-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
                    {cfg.isEn ? (
                      <span>{cfg.waAdminLabel}</span>
                    ) : (
                      <span>{bind(block, "extra.wa_admin_label")}</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F9FAFB]">
                    <span>{bind(block, "extra.whatsapp_display")}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/[0.08] pt-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
                    {cfg.isEn ? (
                      <span>{cfg.scheduleLabel}</span>
                    ) : (
                      <span>{bind(block, "extra.schedule_label")}</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-[#D1D5DB]">
                    {cfg.isEn ? (
                      <span>{cfg.hours}</span>
                    ) : (
                      <span>{bind(block, "extra.hours")}</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={cfg.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-sans text-xs font-bold tracking-[0.1em] text-[#111216] uppercase transition-colors hover:bg-[#FF6B35] sm:w-auto sm:text-sm"
              >
                {cfg.isEn ? (
                  <span>{cfg.mapsCtaLabel}</span>
                ) : (
                  <span>{bind(block, "extra.maps_cta_label")}</span>
                )}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
