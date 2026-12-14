import { tr, type Locale } from "./i18n";

export type { Locale };

export type LandingItem = {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
  image_url?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
};

type LandingBlockExtra = Record<string, unknown> & {
  address?: string | null;
  back_top_label?: string | null;
  bike_label?: string | null;
  col_contact_title?: string | null;
  col_nav_title?: string | null;
  col_services_title?: string | null;
  copyright_tagline?: string | null;
  cta_label?: string | null;
  form_subtitle?: string | null;
  form_title?: string | null;
  hours?: string | null;
  instagram_user?: string | null;
  location_desc?: string | null;
  location_eyebrow?: string | null;
  location_title?: string | null;
  maps_cta_label?: string | null;
  maps_route_label?: string | null;
  menu_label?: string | null;
  name_label?: string | null;
  notes_label?: string | null;
  pin_label?: string | null;
  primary_cta_label?: string | null;
  schedule_label?: string | null;
  submit_label?: string | null;
  tiktok_label?: string | null;
  title_line2?: string | null;
  topic_label?: string | null;
  wa_admin_label?: string | null;
  wa_chat_label?: string | null;
  whatsapp_display?: string | null;
};

export type LandingBlock = {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  icon?: string;
  order?: number;
  extra?: LandingBlockExtra | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

export type ServiceIconKey = "rangka" | "body" | "kaki" | "mesin" | "kelistrikan" | "mentahan";
export type AboutIconKey = "compass" | "wrench" | "layers";

function readText(val: unknown, fallback = ""): string {
  return typeof val === "string" ? val : fallback;
}

function readNum(val: unknown, fallback: number): number {
  const n = typeof val === "number" ? val : Number(val);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function readPct(val: unknown, fallback: number): number {
  const n = typeof val === "number" ? val : Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeAssetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^\/https?:\/\//i.test(trimmed)) return trimmed.slice(1);
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

/** Normalize relative asset paths while preserving remote HTTPS and rooted URLs. */
export function cleanAsset(url?: unknown, fallback = ""): string {
  if (typeof url === "string" && url.trim().length > 0) {
    return normalizeAssetUrl(url);
  }
  return fallback.trim().length > 0 ? normalizeAssetUrl(fallback) : "";
}

export function sortedBlocks(blocks?: LandingBlock[]): LandingBlock[] {
  if (!blocks) return [];
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedItems(items?: LandingItem[]): LandingItem[] {
  if (!items) return [];
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function blockRenderKey(pIdx: number, sIdx: number, bIdx: number): string {
  return `block-${pIdx}-${sIdx}-${bIdx}`;
}

export function isMainBlock(block?: LandingBlock): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section?: LandingSection): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b?.order ?? 0) > 0);
}

export function secondBlock(section?: LandingSection): LandingBlock | undefined {
  return sortedBlocks(section?.blocks).find((b) => (b?.order ?? 0) === 1);
}

export function secondBlockItems(section?: LandingSection): LandingItem[] {
  return sortedItems(secondBlock(section)?.items);
}

export function revealUp(delay = 0) {
  return {
    "data-reveal": "up",
    "data-delay": String(delay),
  };
}

export function revealLeft(delay = 0) {
  return {
    "data-reveal": "left",
    "data-delay": String(delay),
  };
}

export function revealRight(delay = 0) {
  return {
    "data-reveal": "right",
    "data-delay": String(delay),
  };
}

export function heroEnterAttr(delay = 0) {
  return {
    "data-hero-enter": "true",
    "data-delay": String(delay),
  };
}

export function heroStageAttr() {
  return { "data-hero-stage": "true" };
}

export function heroBikeParallaxAttr() {
  return { "data-hero-bike": "true" };
}

export function heroTitleParallaxAttr() {
  return { "data-hero-title": "true" };
}

export function imgPerfProps() {
  return {
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}

export function heroBgImgProps() {
  return {
    fetchPriority: "high" as const,
    decoding: "async" as const,
  };
}

export function heroBikeImgProps() {
  return {
    fetchPriority: "high" as const,
    decoding: "async" as const,
  };
}

export function heroEdgeImgProps() {
  return {
    "aria-hidden": true as const,
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}

export function logoSizeProps() {
  return {
    width: 560,
    height: 240,
    decoding: "async" as const,
  };
}

export function galleryCardImgProps() {
  return {
    draggable: false as const,
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}

export function galleryLightboxImgProps() {
  return {
    fetchPriority: "high" as const,
    decoding: "async" as const,
  };
}

export function heroBgWrapperAttrs() {
  return {
    className: "absolute inset-0",
  };
}

export function cmsIgnoreAttrs() {
  return { "data-cms-ignore": "true" as const };
}

export function ariaLabelAttr(label?: string) {
  return label ? { "aria-label": label } : {};
}

export function ariaCurrentAttr(active: boolean) {
  return active ? { "aria-current": "true" as const } : {};
}

export function ariaModalAttrs(titleId?: string) {
  return {
    role: "dialog" as const,
    "aria-modal": true,
    ...(titleId ? { "aria-labelledby": titleId } : {}),
  };
}

export function regionProps(label: string) {
  return {
    role: "region" as const,
    "aria-label": label,
  };
}

export function mobileDrawerAttrs(label: string) {
  return {
    id: "mobile-nav-drawer",
    "aria-label": label,
  };
}

export function expandedControlsAttrs(expanded: boolean, controlsId = "mobile-nav-drawer") {
  return {
    "aria-expanded": expanded,
    "aria-controls": controlsId,
  };
}

export function iframePerfProps(title?: string) {
  return {
    ...(title ? { title } : {}),
    loading: "lazy" as const,
    referrerPolicy: "strict-origin-when-cross-origin" as const,
    allowFullScreen: true,
  };
}

function contactInputProps(field: "name" | "bike", placeholder: string) {
  return {
    id: field === "name" ? "contact-name" : "contact-bike",
    type: "text" as const,
    placeholder,
    className:
      "mt-1.5 min-h-[46px] w-full rounded-xl border border-white/10 bg-[#0E1015] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:border-[#FF6B35] focus:outline-none",
  };
}

function contactLabelForProps(field: "name" | "bike" | "topic" | "notes") {
  const idMap = {
    name: "contact-name",
    bike: "contact-bike",
    topic: "contact-topic",
    notes: "contact-notes",
  } as const;
  return { htmlFor: idMap[field] };
}

export function contactNameInputProps(placeholder: string) {
  return contactInputProps("name", placeholder);
}

export function contactBikeInputProps(placeholder: string) {
  return contactInputProps("bike", placeholder);
}

export function contactNameLabelProps() {
  return contactLabelForProps("name");
}

export function contactBikeLabelProps() {
  return contactLabelForProps("bike");
}

export function contactTopicLabelProps() {
  return contactLabelForProps("topic");
}

export function contactNotesLabelProps() {
  return contactLabelForProps("notes");
}

export function contactTopicSelectProps() {
  return {
    id: "contact-topic",
    className:
      "mt-1.5 min-h-[46px] w-full rounded-xl border border-white/10 bg-[#0E1015] px-3.5 py-2.5 text-sm text-[#F9FAFB] focus:border-[#FF6B35] focus:outline-none",
  };
}

export function contactNotesTextareaProps(placeholder: string) {
  return {
    id: "contact-notes",
    rows: 3,
    maxLength: 300,
    placeholder,
    className:
      "mt-1.5 w-full rounded-xl border border-white/10 bg-[#0E1015] p-3.5 text-sm text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:border-[#FF6B35] focus:outline-none",
  };
}

export function heroMobileMediaQuery(): string {
  return "(max-width: 767px)";
}

export function heroActionId(): string {
  return "#hero";
}

export function serviceSectionHref(item?: LandingItem): string {
  return readText(item?.icon, "#layanan");
}

export function externalLinkAttrs(url: string) {
  if (url.startsWith("http")) {
    return { target: "_blank" as const, rel: "noopener noreferrer" };
  }
  return {};
}

export function openExternalWindow(url: string) {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function lockDocumentScroll(lock: boolean) {
  if (typeof document === "undefined") return () => {};
  const original = document.body.style.overflow;
  if (lock) {
    document.body.style.overflow = "hidden";
  }
  return () => {
    document.body.style.overflow = original;
  };
}

export function activeElementRef(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return document.activeElement as HTMLElement | null;
}

export function focusElement(el: HTMLElement | null) {
  if (!el) return;
  el.focus();
}

export function isEscapeKey(key: string): boolean {
  return key === "Escape" || key === "Esc";
}

export function isArrowLeftKey(key: string): boolean {
  return key === "ArrowLeft";
}

export function isArrowRightKey(key: string): boolean {
  return key === "ArrowRight";
}

export function attachKeydown(handler: (key: string) => void) {
  if (typeof window === "undefined") return () => {};
  const listener = (e: KeyboardEvent) => handler(e.key);
  window.addEventListener("keydown", listener);
  return () => window.removeEventListener("keydown", listener);
}

export function attachWindowScroll(threshold: number, onStateChange: (scrolled: boolean) => void) {
  if (typeof window === "undefined") return () => {};
  const onScroll = () => {
    onStateChange(window.scrollY > threshold);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  return () => window.removeEventListener("scroll", onScroll);
}

export function attachWindowResize(handler: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", handler);
  return () => window.removeEventListener("resize", handler);
}

export function attachPointerDragListeners(
  onMove: (e: PointerEvent) => void,
  onEnd: (e: PointerEvent) => void,
) {
  if (typeof window === "undefined") return () => {};
  const restoreCursor = setBodyGrabCursor(true);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onEnd);
  window.addEventListener("pointercancel", onEnd);
  return () => {
    restoreCursor();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onEnd);
    window.removeEventListener("pointercancel", onEnd);
  };
}

export function captureElementPointer(el: HTMLElement | null, pointerId: number | null): boolean {
  if (!el || pointerId === null) return false;
  try {
    el.setPointerCapture(pointerId);
    return true;
  } catch {
    return false;
  }
}

export function releaseElementPointer(el: HTMLElement | null, pointerId: number | null) {
  if (!el || pointerId === null) return;
  try {
    if (el.hasPointerCapture?.(pointerId)) {
      el.releasePointerCapture(pointerId);
    }
  } catch {
    // Ignore pointer release errors after unmount or cancel.
  }
}

export function attachWheelHorizontal(
  el: HTMLElement | null,
  onDelta: (delta: number) => void,
) {
  if (!el) return () => {};
  const onWheel = (e: WheelEvent) => {
    const isHorizontalIntent =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      (e.shiftKey && Math.abs(e.deltaY) > 0);
    if (!isHorizontalIntent) return;
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    onDelta(delta);
  };
  el.addEventListener("wheel", onWheel, { passive: false });
  return () => el.removeEventListener("wheel", onWheel);
}

export function isNonPrimaryMouseDown(pointerType: string, button: number): boolean {
  return pointerType === "mouse" && button !== 0;
}

export function observeActiveSection(
  items: LandingItem[],
  onActiveChange: (hash: string) => void,
) {
  if (typeof window === "undefined") return () => {};
  const sectionIds = sortedItems(items)
    .map((item) => readText(item.icon))
    .filter((href) => href.startsWith("#"))
    .map((href) => href.slice(1));

  const updateActiveByScroll = () => {
    const markerY = window.scrollY + window.innerHeight * 0.35;
    let current = sectionIds[0] ? `#${sectionIds[0]}` : "#hero";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= markerY) {
        current = `#${id}`;
      }
    }
    onActiveChange(current);
  };

  updateActiveByScroll();
  window.addEventListener("scroll", updateActiveByScroll, { passive: true });
  window.addEventListener("resize", updateActiveByScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", updateActiveByScroll);
    window.removeEventListener("resize", updateActiveByScroll);
  };
}

export function buildDirectWhatsAppUrl(
  phone: string,
  topic: string,
  locale: Locale,
): string {
  const cleanPhone = phone.replace(/\D/g, "");
  const cleanTopic = topic.trim();
  const text =
    locale === "en"
      ? `Hello BSK Custom, I would like to consult about ${cleanTopic} and ask for workshop availability.`
      : `Halo BSK Custom, saya ingin konsultasi mengenai ${cleanTopic} dan cek jadwal bengkel.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function buildContactWhatsAppUrl(
  phone: string,
  name: string,
  bikeModel: string,
  topic: string,
  notes: string,
  locale: Locale,
): string {
  const cleanPhone = phone.replace(/\D/g, "");
  const sender = name.trim() || (locale === "en" ? "Customer" : "Owner Motor");
  const bike = bikeModel.trim() || (locale === "en" ? "Not specified yet" : "Belum disebut");
  const detail = notes.trim();
  const translatedTopic = tr(topic, locale);

  const text =
    locale === "en"
      ? `Hello BSK Custom, my name is ${sender}.\n• Motorcycle Base: ${bike}\n• Service Needed: ${translatedTopic}${
          detail ? `\n• Notes: ${detail}` : ""
        }\n\nWould like to consult and check workshop schedule.`
      : `Halo BSK Custom, saya ${sender}.\n• Basis Motor: ${bike}\n• Keperluan: ${translatedTopic}${
          detail ? `\n• Kondisi / Catatan: ${detail}` : ""
        }\n\nMau konsultasi garapan dan cek jadwal bengkel ya min.`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}

export function wrapTrackOffset(x: number, setWidth: number): number {
  if (setWidth <= 0) return 0;
  const mod = ((x % setWidth) + setWidth) % setWidth;
  return mod - setWidth;
}

export function wrapContinuousOffset(idx: number, pos: number, length: number): number {
  let diff = idx - pos;
  diff -= Math.round(diff / length) * length;
  return diff;
}

export function wrapIndex(pos: number, length: number): number {
  return ((Math.round(pos) % length) + length) % length;
}

export function formatStepNumber(idx: number): string {
  return `0${idx + 1}`;
}

export function formatNotesCounter(count: number): string {
  return `${count}/300`;
}

export function heroShadowPosStyle(pct: number): { left: string } {
  return { left: `${pct}%` };
}

export function brandIconClass(custom?: string): string {
  return custom || "h-5 w-5";
}

export function headerBarClass(scrolled: boolean): string {
  return `bsk-dark-section fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
    scrolled
      ? "border-b border-white/[0.08] bg-[#090A0D]/85 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
      : "bg-gradient-to-b from-[#07080A]/80 via-[#07080A]/35 to-transparent"
  }`;
}

export function desktopNavLinkClass(isActive: boolean): string {
  return `relative inline-flex min-h-[44px] items-center px-1 text-xs font-semibold tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
    isActive ? "text-[#FF8A5B]" : "text-[#D1D5DB] hover:text-[#F9FAFB]"
  }`;
}

export function mobileNavLinkClass(isActive: boolean): string {
  return `flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-semibold tracking-wider uppercase transition-colors ${
    isActive
      ? "bg-[#FF6B35]/12 text-[#FF8A5B]"
      : "text-[#E5E7EB] hover:bg-white/[0.04] hover:text-[#F9FAFB]"
  }`;
}

export function heroSlideCategoryClass(isActive: boolean): string {
  return isActive ? "block truncate" : "hidden";
}

export function slideVisibilityClass(isActive: boolean): string {
  return isActive ? "block" : "hidden";
}

export function heroBikeStageClass(isActive: boolean): string {
  return isActive
    ? "bsk-bike-swap relative flex max-h-full max-w-full items-end justify-center"
    : "hidden";
}

export function serviceArticleClass(isWide: boolean): string {
  return `group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141518] p-6 transition-colors duration-200 hover:border-[#FF6B35]/45 hover:bg-[#16181D] sm:p-7 md:min-h-[290px] lg:min-h-[330px] xl:p-8 ${
    isWide ? "md:col-span-2 lg:col-span-2" : "lg:col-span-1"
  }`;
}

export function serviceHeadingClass(isWide: boolean): string {
  return `mt-7 font-display leading-snug font-bold tracking-tight text-[#F9FAFB] ${
    isWide ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-[1.35rem]"
  }`;
}

export function serviceDescClass(isWide: boolean): string {
  return `mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px] ${
    isWide ? "max-w-xl" : ""
  }`;
}

export function serviceCtaClass(isWide: boolean): string {
  return `mt-5 inline-flex min-h-[44px] w-full items-center text-left text-[13px] font-semibold text-[#FF8A5B] transition-colors hover:text-[#F9FAFB] sm:text-sm ${
    isWide ? "justify-start gap-2.5" : "justify-between gap-2"
  }`;
}

export function galleryStageClass(isDragging: boolean): string {
  return `relative mx-auto h-[370px] w-full max-w-[1320px] touch-pan-y select-none sm:h-[470px] lg:h-[520px] ${
    isDragging ? "cursor-grabbing" : "cursor-grab"
  }`;
}

export function galleryCardClass(isDragging: boolean, isActive: boolean): string {
  const cursor = isDragging ? "cursor-grabbing" : isActive ? "cursor-grab" : "cursor-pointer";
  return `bsk-coverflow-card group absolute top-1/2 left-1/2 aspect-[3/4] w-[250px] overflow-hidden rounded-2xl bg-[#141518] shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:w-[325px] lg:w-[360px] ${cursor}`;
}

export function marqueeRegionClass(isDragging: boolean): string {
  return `relative flex overflow-hidden touch-pan-y select-none ${
    isDragging ? "cursor-grabbing" : "cursor-grab"
  }`;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function marqueeSpeedPx(reverse?: boolean): number {
  if (prefersReducedMotion()) return 0;
  return reverse ? -38 : 38;
}

function setBodyGrabCursor(active: boolean): () => void {
  if (typeof document === "undefined") return () => {};
  const prevCursor = document.body.style.cursor;
  if (active) {
    document.body.style.cursor = "grabbing";
  }
  return () => {
    document.body.style.cursor = prevCursor;
  };
}

export function applyTrackTransform(el: HTMLElement | null, offsetPx: number) {
  if (!el) return;
  el.style.transform = `translate3d(${offsetPx.toFixed(2)}px, 0, 0)`;
}

export function findTestimonialCardHovered(x: number, y: number): boolean {
  if (typeof document === "undefined") return false;
  const underCursor = document.elementFromPoint(x, y);
  return Boolean(underCursor?.closest(".bsk-testimonial-card"));
}

export function dupCardKey(orderKey: number, copyIdx: number): string {
  return `dup-${copyIdx}-${orderKey}`;
}

export function dupSetKeys(): number[] {
  return [1, 2];
}

export function computeCardRevealDelay(idx: number): number {
  return Number((idx * 0.05).toFixed(2));
}

export function computeGalleryInitialWarm(length: number): number[] {
  const initial: number[] = [];
  for (let i = 0; i < length; i++) {
    if (Math.abs(wrapContinuousOffset(i, 0, length)) <= 5) {
      initial.push(i);
    }
  }
  return initial;
}

export function mergeGalleryWarm(prevWarm: number[], nearest: number, length: number): number[] {
  const nextWarm = new Set(prevWarm);
  for (let i = 0; i < length; i++) {
    if (Math.abs(wrapContinuousOffset(i, nearest, length)) <= 5) {
      nextWarm.add(i);
    }
  }
  return nextWarm.size === prevWarm.length ? prevWarm : Array.from(nextWarm);
}

export function applyCoverflowTransforms(
  cardRefs: Array<HTMLButtonElement | null>,
  stageWidth: number,
  pos: number,
  length: number,
  isDraggingNow: boolean,
) {
  const maxVisible = stageWidth >= 960 ? 3.55 : stageWidth >= 600 ? 2.55 : 1.55;

  for (let idx = 0; idx < length; idx++) {
    const el = cardRefs[idx];
    if (!el) continue;

    const rel = wrapContinuousOffset(idx, pos, length);
    const abs = Math.abs(rel);
    el.dataset.ready = "true";

    if (abs > maxVisible) {
      el.style.visibility = "hidden";
      el.style.pointerEvents = "none";
      continue;
    }

    const translatePct =
      abs <= 1
        ? rel * 54
        : abs <= 2
          ? Math.sign(rel) * (54 + (abs - 1) * 42)
          : Math.sign(rel) * (96 + (abs - 2) * 34);
    const scaleVal = abs <= 2 ? 1 - abs * 0.16 : Math.max(0.42, 0.68 - (abs - 2) * 0.14);
    const zVal = Math.round(50 - abs * 10);
    const dim =
      abs <= 1
        ? Math.max(0.5, 1 - abs * 0.5)
        : abs <= 2
          ? Math.max(0.28, 0.5 - (abs - 1) * 0.22)
          : Math.max(0.12, 0.28 - (abs - 2) * 0.12);
    const dimHover = Math.min(1, dim + 0.24);
    const isCenterNow = abs < 0.35;

    el.style.visibility = "visible";
    el.style.pointerEvents = "auto";
    el.style.zIndex = String(zVal);
    el.style.transform = `translate(-50%, -50%) translateX(${translatePct.toFixed(2)}%) scale(${scaleVal.toFixed(4)})`;
    el.style.setProperty("--dim", dim.toFixed(3));
    el.style.setProperty("--dim-hover", dimHover.toFixed(3));
    el.dataset.active = isCenterNow ? "true" : "false";
    el.dataset.dragging = isDraggingNow ? "true" : "false";
  }
}

export function readBlockCopy(block: LandingBlock, locale: Locale) {
  return {
    isEn: locale === "en",
    headA: tr(readText(block?.title), locale),
    headB: tr(readText(block?.subtitle), locale),
    bodyCopy: tr(readText(block?.description), locale),
  };
}

export function readItemCopy(item: LandingItem, locale: Locale) {
  const rawLabel = readText(item?.title);
  const href = readText(item?.icon, "#hero");
  return {
    isEn: locale === "en",
    href,
    isExternal: href.startsWith("http"),
    rawLabel,
    labelText: tr(rawLabel, locale),
    descText: tr(readText(item?.description), locale),
  };
}

export function readNavConfig(block: LandingBlock, locale: Locale, mobileMenuOpen: boolean) {
  const ex = block?.extra || {};
  const waPhone = readText(ex.whatsapp_number, "6282223145215");
  const topicRaw = readText(ex.cta_topic, "konsep garapan motor");
  const topic = tr(topicRaw, locale);
  const openAria = tr(readText(ex.menu_open_aria, "Buka menu navigasi"), locale);
  const closeAria = tr(readText(ex.menu_close_aria, "Tutup menu navigasi"), locale);

  return {
    isEn: locale === "en",
    homeHref: readText(ex.home_href, "#hero"),
    homeAria: tr(readText(ex.home_aria, "Beranda BSK Custom"), locale),
    navAria: tr(readText(ex.nav_aria, "Navigasi utama"), locale),
    mobileNavAria: tr(readText(ex.mobile_nav_aria, "Navigasi seluler"), locale),
    logoAlt: tr(readText(block?.description, "BSK Custom - Tata Body CB"), locale),
    waHref: buildDirectWhatsAppUrl(waPhone, topic, locale),
    ctaLabel: tr(readText(block?.subtitle, "Konsultasi"), locale),
    menuLabel: tr(readText(ex.menu_label, "Menu"), locale),
    menuAria: mobileMenuOpen ? closeAria : openAria,
    langAria:
      locale === "id"
        ? readText(ex.lang_aria_id, "Ganti ke Bahasa Inggris")
        : readText(ex.lang_aria_en, "Switch to Indonesian"),
    localeBadge: locale.toUpperCase(),
  };
}

export function readHeroConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "hero"),
    mobileBgSrc: cleanAsset(ex.bg_mobile_url, "assets/background-mobile.webp"),
    desktopBgSrc: cleanAsset(block?.image_url, "assets/background.webp"),
    subtitleLabel: tr(readText(block?.subtitle, "BSK CUSTOM"), locale),
    ctaLabel: tr(readText(ex.primary_cta_label, "Konsultasi Konsep Garapan"), locale),
    whatsappNumber: readText(ex.whatsapp_number, "6282223145215"),
    prevAria: tr(readText(ex.prev_aria, "Motor Sebelumnya"), locale),
    nextAria: tr(readText(ex.next_aria, "Motor Berikutnya"), locale),
  };
}

export function readHeroBike(bikeBlock: LandingBlock, locale: Locale) {
  const ex = bikeBlock?.extra || {};
  const heroTitle = readText(bikeBlock?.title, "CB 100 BLACK");
  const displayName = readText(ex.display_name, heroTitle);
  const categoryLabel = tr(readText(bikeBlock?.subtitle, "Tata Body & Rolling Chassis"), locale);
  return {
    isEn: locale === "en",
    key: `bike-${bikeBlock?.order ?? 0}`,
    heroTitle,
    displayName,
    categoryLabel,
    imageSrc: cleanAsset(bikeBlock?.image_url, "assets/bikes/5.webp"),
    imageAlt: `${displayName} - ${categoryLabel}`,
    width: readNum(ex.img_width, 1280),
    height: readNum(ex.img_height, 789),
    standX: readPct(ex.stand_x, 43),
    rearX: readPct(ex.rear_x, 18),
    frontX: readPct(ex.front_x, 83),
  };
}

export function heroStepAria(prefix: string, bikeName: string): string {
  return `${prefix}: ${bikeName}`;
}

export function readAboutConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  const waNumber = readText(ex.whatsapp_number, "6282223145215");
  const ctaTopic = tr(readText(ex.cta_topic, "tata body dan custom rangka"), locale);
  const introTopic = tr(readText(ex.wa_intro_topic, "tata body motor"), locale);
  const igUrl = readText(ex.instagram_url, "https://instagram.com/bsk_custom_wwe");
  const tiktokUrl = readText(ex.tiktok_url, "/#");

  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "about"),
    imageAlt: tr(
      readText(
        ex.image_alt,
        "Proses pengerjaan tata body dan perakitan rangka di bengkel BSK Custom",
      ),
      locale,
    ),
    ctaLabel: tr(readText(ex.cta_label, "Konsultasi Konsep Garapan"), locale),
    waCtaHref: buildDirectWhatsAppUrl(waNumber, ctaTopic, locale),
    waQuickHref: buildDirectWhatsAppUrl(waNumber, introTopic, locale),
    igUrl,
    tiktokUrl,
    igAria: tr(readText(ex.instagram_aria, "Instagram BSK Custom"), locale),
    tiktokAria: tr(readText(ex.tiktok_aria, "TikTok BSK Custom"), locale),
    waAria: tr(readText(ex.whatsapp_aria, "WhatsApp BSK Custom"), locale),
  };
}

export function readAboutIconIndex(item: LandingItem, idx: number): 0 | 1 | 2 {
  const raw = readText(item?.icon);
  if (raw === "wrench") return 1;
  if (raw === "layers") return 2;
  if (raw === "compass") return 0;
  return (idx % 3) as 0 | 1 | 2;
}

export function readServiceConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "layanan"),
    lineTwo: tr(readText(ex.title_line2, "Presisi di rangka & mesin."), locale),
    whatsappNumber: readText(ex.whatsapp_number, "6282223145215"),
  };
}

export function readServiceCard(cardBlock: LandingBlock, whatsappNumber: string, locale: Locale) {
  const ex = cardBlock?.extra || {};
  const isWide = Number(ex.span ?? 1) === 2;
  const rawIcon = readText(cardBlock?.icon);
  const iconIdx =
    rawIcon === "body"
      ? 1
      : rawIcon === "kaki"
        ? 2
        : rawIcon === "mesin"
          ? 3
          : rawIcon === "kelistrikan"
            ? 4
            : rawIcon === "mentahan"
              ? 5
              : 0;
  const titleText = tr(readText(cardBlock?.title, "layanan bengkel"), locale);
  const descText = tr(readText(cardBlock?.description), locale);
  const ctaText = tr(readText(cardBlock?.subtitle, "Konsultasi layanan ini"), locale);

  return {
    isEn: locale === "en",
    key: `svc-${cardBlock?.order ?? 0}`,
    isWide,
    iconIdx,
    titleText,
    descText,
    ctaText,
    ctaHref: buildDirectWhatsAppUrl(whatsappNumber, titleText, locale),
    tags: sortedItems(cardBlock?.items),
  };
}

export function readGalleryConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "galeri"),
    prevAria: tr(readText(ex.prev_aria, "Foto Sebelumnya"), locale),
    nextAria: tr(readText(ex.next_aria, "Foto Berikutnya"), locale),
    closeAria: tr(readText(ex.close_aria, "Tutup preview foto"), locale),
    openPrefix: tr(readText(ex.open_prefix, "Show Foto Penuh"), locale),
  };
}

export function readGalleryCard(
  cardBlock: LandingBlock,
  locale: Locale,
  openPrefix: string,
  isActive: boolean,
) {
  const ex = cardBlock?.extra || {};
  const titleText = tr(readText(cardBlock?.title), locale);
  const descText = tr(readText(cardBlock?.description), locale);
  return {
    isEn: locale === "en",
    key: `galeri-${cardBlock?.order ?? 0}`,
    titleText,
    descText,
    imageSrc: cleanAsset(cardBlock?.image_url, "assets/galeri/galeri1.webp"),
    width: readNum(ex.img_width, 840),
    height: readNum(ex.img_height, 1114),
    btnAria: isActive ? `${openPrefix}: ${titleText}` : titleText,
  };
}

export function readTestimonialsConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "testimoni"),
    lineTwo: tr(readText(ex.title_line2, "Lempeng, Rapi, Enak Dipake."), locale),
    topAria: tr(readText(ex.row_top_aria, "Testimoni pelanggan baris atas"), locale),
    bottomAria: tr(readText(ex.row_bottom_aria, "Testimoni pelanggan baris bawah"), locale),
  };
}

export function readTestimonialItem(cardBlock: LandingBlock, locale: Locale) {
  const authorName = readText(cardBlock?.title);
  return {
    isEn: locale === "en",
    key: `testi-${cardBlock?.order ?? 0}`,
    authorName,
    initials: getInitials(authorName || "BSK"),
    bikeLabel: tr(readText(cardBlock?.subtitle), locale),
    quoteCopy: tr(readText(cardBlock?.description), locale),
  };
}

export function readContactConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  const whatsappNumber = readText(ex.whatsapp_number, "6282223145215").replace(/\D/g, "");
  return {
    isEn: locale === "en",
    sectionId: readText(ex.section_id, "kontak"),
    whatsappNumber,
    whatsappDirectHref: `https://wa.me/${whatsappNumber}`,
    whatsappDisplay: readText(ex.whatsapp_display, "+62 822-2314-5215"),
    instagramUser: readText(ex.instagram_user, "@bsk_custom_wwe"),
    instagramUrl: readText(ex.instagram_url, "https://instagram.com/bsk_custom_wwe"),
    tiktokLabel: tr(readText(ex.tiktok_label, "TikTok"), locale),
    tiktokUrl: readText(ex.tiktok_url, "/#"),
    address: tr(readText(ex.address, "BSK CUSTOM (Pin Lokasi Google Maps)"), locale),
    hours: tr(readText(ex.hours, "Konfirmasi jadwal & antrean via WhatsApp sebelum datang."), locale),
    mapsEmbedUrl: readText(
      ex.maps_embed_url,
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.294189781254!2d113.762836!3d-8.071447100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6eb0049ae15a7%3A0xf1b87ec022ef0a96!2sBSK%20CUSTOM!5e0!3m2!1sid!2sid!4v1795635024596!5m2!1sid!2sid",
    ),
    mapsUrl: readText(
      ex.maps_url,
      "https://www.google.com/maps/search/?api=1&query=-8.0714471%2C113.762836",
    ),
    formTitle: tr(readText(ex.form_title, "Kirim Pesan Cepat"), locale),
    formSubtitle: tr(
      readText(ex.form_subtitle, "Isi singkat lalu langsung teruskan ke WhatsApp admin."),
      locale,
    ),
    nameLabel: tr(readText(ex.name_label, "Nama"), locale),
    namePlaceholder: tr(readText(ex.name_placeholder, "Nama kamu"), locale),
    bikeLabel: tr(readText(ex.bike_label, "Basis Motor"), locale),
    bikePlaceholder: tr(readText(ex.bike_placeholder, "Misal: CB 100 / GL"), locale),
    topicLabel: tr(readText(ex.topic_label, "Keperluan Garapan"), locale),
    notesLabel: tr(readText(ex.notes_label, "Kondisi / Catatan Motor"), locale),
    notesPlaceholder: tr(
      readText(
        ex.notes_placeholder,
        "Ceritakan kondisi motor sekarang atau ubahan yang diinginkan...",
      ),
      locale,
    ),
    submitLabel: tr(readText(ex.submit_label, "Kirim via WhatsApp"), locale),
    readyPrefix: tr(readText(ex.ready_prefix, "Pesan siap dikirim:"), locale),
    openWaLabel: tr(readText(ex.open_wa_label, "Buka WhatsApp Sekarang"), locale),
    mapIframeTitle: tr(readText(ex.map_iframe_title, "Peta lokasi bengkel BSK Custom"), locale),
    locationEyebrow: tr(readText(ex.location_eyebrow, "LOKASI WORKSHOP"), locale),
    locationTitle: tr(readText(ex.location_title, "Mampir Langsung ke BSK Custom"), locale),
    locationDesc: tr(
      readText(
        ex.location_desc,
        "Bisa bawa unit langsung ke bengkel untuk ukur rangka, fitting bodi, atau diskusi ubahan bareng mekanik. Gunakan pin Google Maps BSK CUSTOM di sebelah untuk rute tercepat.",
      ),
      locale,
    ),
    pinLabel: tr(readText(ex.pin_label, "Titik Lokasi Maps"), locale),
    waAdminLabel: tr(readText(ex.wa_admin_label, "WhatsApp Admin"), locale),
    scheduleLabel: tr(readText(ex.schedule_label, "Jadwal Workshop"), locale),
    mapsCtaLabel: tr(readText(ex.maps_cta_label, "Buka di Google Maps"), locale),
  };
}

export function readFooterConfig(block: LandingBlock, locale: Locale) {
  const ex = block?.extra || {};
  const waNumber = readText(ex.whatsapp_number, "6282223145215").replace(/\D/g, "");
  const topic = tr(readText(ex.cta_topic, "konsep garapan motor"), locale);
  const langIdLabel = readText(ex.lang_id_label, "Indonesia");
  const langEnLabel = readText(ex.lang_en_label, "English");

  return {
    isEn: locale === "en",
    homeHref: readText(ex.home_href, "#hero"),
    brandAria: readText(ex.brand_aria, "BSK Custom"),
    logoAlt: readText(block?.title, "BSK Custom"),
    tagline: tr(readText(block?.description, "Tata body rapi. Rangka presisi. Siap turun jalan."), locale),
    colNavTitle: tr(readText(ex.col_nav_title, "Bengkel"), locale),
    colServicesTitle: tr(readText(ex.col_services_title, "Layanan"), locale),
    colContactTitle: tr(readText(ex.col_contact_title, "Kontak"), locale),
    copyrightTagline: tr(
      readText(ex.copyright_tagline, "Spesialis Tata Body CB & Rangka Presisi."),
      locale,
    ),
    backTopLabel: tr(readText(ex.back_top_label, "Kembali ke Atas"), locale),
    waChatLabel: tr(readText(ex.wa_chat_label, "Chat WhatsApp"), locale),
    mapsRouteLabel: tr(readText(ex.maps_route_label, "Rute Bengkel"), locale),
    langLabel: locale === "id" ? langIdLabel : langEnLabel,
    langAria:
      locale === "id"
        ? readText(ex.lang_aria_id, "Ganti ke Bahasa Inggris")
        : readText(ex.lang_aria_en, "Switch to Indonesian"),
    waDirectHref: `https://wa.me/${waNumber}`,
    waQuickHref: buildDirectWhatsAppUrl(waNumber, topic, locale),
    waDisplay: readText(ex.whatsapp_display, "+62 822-2314-5215"),
    igUser: readText(ex.instagram_user, "@bsk_custom_wwe"),
    igUrl: readText(ex.instagram_url, "https://instagram.com/bsk_custom_wwe"),
    tiktokUrl: readText(ex.tiktok_url, "/#"),
    address: tr(readText(ex.address, "BSK CUSTOM (Pin Lokasi Google Maps)"), locale),
    mapsUrl: readText(
      ex.maps_url,
      "https://www.google.com/maps/search/?api=1&query=-8.0714471%2C113.762836",
    ),
    igAria: tr(readText(ex.instagram_aria, "Instagram BSK Custom"), locale),
    tiktokAria: tr(readText(ex.tiktok_aria, "TikTok BSK Custom"), locale),
    waAria: tr(readText(ex.whatsapp_aria, "WhatsApp BSK Custom"), locale),
    mapsAria: tr(readText(ex.maps_aria, "Google Maps BSK Custom"), locale),
  };
}
