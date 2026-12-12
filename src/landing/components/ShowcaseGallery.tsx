"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { bind } from "../lib/bind";
import { useLocale } from "../lib/i18n";
import {
  activeElementRef,
  applyCoverflowTransforms,
  ariaLabelAttr,
  ariaModalAttrs,
  attachKeydown,
  attachPointerDragListeners,
  attachWheelHorizontal,
  attachWindowResize,
  captureElementPointer,
  childBlocks,
  cmsIgnoreAttrs,
  computeGalleryInitialWarm,
  focusElement,
  galleryCardClass,
  galleryCardImgProps,
  galleryLightboxImgProps,
  galleryStageClass,
  isArrowLeftKey,
  isArrowRightKey,
  isEscapeKey,
  isMainBlock,
  isNonPrimaryMouseDown,
  lockDocumentScroll,
  mergeGalleryWarm,
  prefersReducedMotion,
  readBlockCopy,
  readGalleryCard,
  readGalleryConfig,
  releaseElementPointer,
  revealUp,
  slideVisibilityClass,
  wrapContinuousOffset,
  wrapIndex,
  type LandingBlock,
  type SectionComponentProps,
} from "../lib/helpers";

export function ShowcaseGallery({ section, block }: SectionComponentProps) {
  const locale = useLocale();
  const items = childBlocks(section);
  const itemCount = items.length;

  const [galleryState, setGalleryState] = useState<{
    activeIndex: number;
    warm: number[];
  }>(() => ({
    activeIndex: 0,
    warm: computeGalleryInitialWarm(itemCount),
  }));

  const activeIndex = itemCount > 0 ? galleryState.activeIndex % itemCount : 0;
  const loadedSet = useMemo(() => new Set(galleryState.warm), [galleryState.warm]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastClientXRef = useRef(0);
  const velocityPxRef = useRef(0);
  const totalMovementRef = useRef(0);
  const pointerIdRef = useRef<number | null>(null);
  const capturedDragRef = useRef(false);
  const suppressClickRef = useRef(false);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const kickAnimationRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (itemCount === 0) return;

    const prefersReduced = prefersReducedMotion();

    const applyTransforms = (pos: number) => {
      applyCoverflowTransforms(
        cardRefs.current,
        stageRef.current?.clientWidth ?? 1280,
        pos,
        itemCount,
        isDraggingRef.current,
      );
    };

    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      const draggingNow = isDraggingRef.current;

      if (prefersReduced) {
        currentPosRef.current = targetPosRef.current;
      } else {
        const factor = draggingNow ? 0.36 : 0.15;
        currentPosRef.current += diff * factor;
      }

      applyTransforms(currentPosRef.current);

      const nearest = wrapIndex(currentPosRef.current, itemCount);
      setGalleryState((prev) => {
        if (prev.activeIndex === nearest) return prev;
        return {
          activeIndex: nearest,
          warm: mergeGalleryWarm(prev.warm, nearest, itemCount),
        };
      });

      const stillMoving = Math.abs(targetPosRef.current - currentPosRef.current) > 0.0012;
      if (stillMoving || draggingNow) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        currentPosRef.current = targetPosRef.current;
        applyTransforms(currentPosRef.current);
        rafIdRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => applyTransforms(currentPosRef.current);
    kickAnimationRef.current = startLoop;
    applyTransforms(currentPosRef.current);
    const detachResize = attachWindowResize(onResize);

    return () => {
      detachResize();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [itemCount]);

  useEffect(() => {
    if (!isDragging) return;
    const DRAG_PX_PER_CARD = 210;

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - lastClientXRef.current;
      lastClientXRef.current = e.clientX;
      velocityPxRef.current = dx;
      totalMovementRef.current += Math.abs(dx);
      if (totalMovementRef.current > 7) {
        suppressClickRef.current = true;
        if (!capturedDragRef.current) {
          capturedDragRef.current = captureElementPointer(stageRef.current, pointerIdRef.current);
        }
      }

      targetPosRef.current -= dx / DRAG_PX_PER_CARD;
      kickAnimationRef.current();
    };

    const finishDrag = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      releaseElementPointer(stageRef.current, pointerIdRef.current);
      pointerIdRef.current = null;
      capturedDragRef.current = false;

      const flickCarry = Math.max(-0.65, Math.min(0.65, -velocityPxRef.current / 28));
      targetPosRef.current = Math.round(targetPosRef.current + flickCarry);
      velocityPxRef.current = 0;
      kickAnimationRef.current();

      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    };

    return attachPointerDragListeners(onPointerMove, finishDrag);
  }, [isDragging]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const WHEEL_PX_PER_CARD = 190;

    const detachWheel = attachWheelHorizontal(stage, (delta) => {
      targetPosRef.current += delta / WHEEL_PX_PER_CARD;
      kickAnimationRef.current();

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        targetPosRef.current = Math.round(targetPosRef.current);
        kickAnimationRef.current();
        wheelSnapTimerRef.current = null;
      }, 130);
    });

    return () => {
      detachWheel();
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null || itemCount === 0) return;
    const previous = activeElementRef();
    const unlockScroll = lockDocumentScroll(true);
    focusElement(closeBtnRef.current);

    const stepItem = (dir: -1 | 1) => {
      if (itemCount <= 1) return;
      const nextIdx = (lightboxIdx + dir + itemCount) % itemCount;
      setLightboxIdx(nextIdx);
      const rel = wrapContinuousOffset(nextIdx, targetPosRef.current, itemCount);
      targetPosRef.current = Math.round(targetPosRef.current + rel);
      kickAnimationRef.current();
    };

    const detachKeys = attachKeydown((key) => {
      if (isEscapeKey(key)) {
        setLightboxIdx(null);
      } else if (isArrowLeftKey(key)) {
        stepItem(-1);
      } else if (isArrowRightKey(key)) {
        stepItem(1);
      }
    });

    return () => {
      unlockScroll();
      detachKeys();
      focusElement(previous);
    };
  }, [lightboxIdx, itemCount]);

  if (!isMainBlock(block)) return null;

  const cfg = readGalleryConfig(block, locale);
  const copy = readBlockCopy(block, locale);
  const activeItem = items[activeIndex] ?? items[0];
  const activeMeta = activeItem ? readGalleryCard(activeItem, locale, cfg.openPrefix, true) : null;
  const lightboxItem: LandingBlock | null = lightboxIdx !== null ? (items[lightboxIdx] ?? null) : null;
  const lightboxMeta = lightboxItem
    ? readGalleryCard(lightboxItem, locale, cfg.openPrefix, true)
    : null;

  const moveBySteps = (steps: number) => {
    targetPosRef.current = Math.round(targetPosRef.current) + steps;
    kickAnimationRef.current();
  };

  const focusNearestItem = (idx: number) => {
    if (itemCount === 0) return;
    const rel = wrapContinuousOffset(idx, targetPosRef.current, itemCount);
    targetPosRef.current = Math.round(targetPosRef.current + rel);
    kickAnimationRef.current();
  };

  const handleLightboxStep = (dir: -1 | 1) => {
    if (lightboxIdx === null || itemCount <= 1) return;
    const nextIdx = (lightboxIdx + dir + itemCount) % itemCount;
    setLightboxIdx(nextIdx);
    focusNearestItem(nextIdx);
  };

  const onStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isNonPrimaryMouseDown(e.pointerType, e.button)) return;
    isDraggingRef.current = true;
    lastClientXRef.current = e.clientX;
    velocityPxRef.current = 0;
    totalMovementRef.current = 0;
    pointerIdRef.current = e.pointerId;
    capturedDragRef.current = false;
    suppressClickRef.current = false;
    setIsDragging(true);
    kickAnimationRef.current();
  };

  return (
    <section
      id={cfg.sectionId}
      className="bsk-dark-section relative overflow-x-clip bg-[linear-gradient(to_bottom,#090A0D_0%,#0C0E13_50%,#090A0D_100%)] text-[#F9FAFB]"
    >
      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-[1440px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-14">
        <div {...revealUp(0)} className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#FF6B35]" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B35] uppercase">
              {copy.isEn ? <span>{copy.headB}</span> : <span>{bind(block, "subtitle")}</span>}
            </p>
          </div>
          <h2 className="mt-4 font-display text-[2.15rem] leading-[1.04] font-bold tracking-[-0.025em] text-[#F9FAFB] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]">
            {copy.isEn ? <span>{copy.headA}</span> : <span>{bind(block, "title")}</span>}
          </h2>
        </div>

        {activeItem && activeMeta && (
          <div {...revealUp(0.08)} className="mt-12">
            <div
              ref={stageRef}
              onPointerDown={onStagePointerDown}
              onDragStart={(e) => e.preventDefault()}
              className={galleryStageClass(isDragging)}
            >
              {items.map((slideBlock, idx) => {
                const isActive = idx === activeIndex;
                const slide = readGalleryCard(slideBlock, locale, cfg.openPrefix, isActive);

                return (
                  <button
                    key={slide.key}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      if (suppressClickRef.current) return;
                      if (isActive) setLightboxIdx(idx);
                      else focusNearestItem(idx);
                    }}
                    {...ariaLabelAttr(slide.btnAria)}
                    className={galleryCardClass(isDragging, isActive)}
                  >
                    {loadedSet.has(idx) && (
                      <img
                        src={bind(slideBlock, "image_url")}
                        alt={slide.titleText}
                        width={slide.width}
                        height={slide.height}
                        {...galleryCardImgProps()}
                        className="bsk-coverflow-img h-full w-full object-cover object-center"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mt-5 flex max-w-2xl items-center justify-between gap-3 sm:mt-6 sm:gap-4">
              <button
                type="button"
                onClick={() => moveBySteps(-1)}
                {...ariaLabelAttr(cfg.prevAria)}
                {...cmsIgnoreAttrs()}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1 text-center">
                {items.map((slideBlock, idx) => {
                  const isActive = idx === activeIndex;
                  const slideMeta = readGalleryCard(slideBlock, locale, cfg.openPrefix, isActive);
                  return (
                    <div
                      key={slideMeta.key}
                      aria-hidden={!isActive}
                      className={slideVisibilityClass(isActive)}
                    >
                      <h3 className="line-clamp-2 font-display text-base leading-snug font-bold text-[#F9FAFB] sm:truncate sm:text-2xl">
                        {slideMeta.isEn ? (
                          <span>{slideMeta.titleText}</span>
                        ) : (
                          <span>{bind(slideBlock, "title")}</span>
                        )}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#A1A1AA] sm:text-sm">
                        {slideMeta.isEn ? (
                          <span>{slideMeta.descText}</span>
                        ) : (
                          <span>{bind(slideBlock, "description")}</span>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => moveBySteps(1)}
                {...ariaLabelAttr(cfg.nextAria)}
                {...cmsIgnoreAttrs()}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141518] text-[#D1D5DB] transition-colors hover:border-[#FF6B35] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {lightboxItem && lightboxMeta && (
        <div
          {...cmsIgnoreAttrs()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          {...ariaModalAttrs()}
          {...ariaLabelAttr(lightboxMeta.titleText)}
        >
          <div
            className="fixed inset-0"
            onClick={() => setLightboxIdx(null)}
            aria-hidden="true"
          />

          <div className="bsk-dialog-in relative z-10 flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#090A0D] text-[#F9FAFB] shadow-2xl">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setLightboxIdx(null)}
              {...ariaLabelAttr(cfg.closeAria)}
              className="absolute top-3 right-3 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#141518]/90 text-white transition-colors hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#111216] sm:top-4 sm:right-4"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex flex-1 items-center justify-center p-3 sm:p-5">
              {itemCount > 1 && (
                <button
                  type="button"
                  onClick={() => handleLightboxStep(-1)}
                  {...ariaLabelAttr(cfg.prevAria)}
                  className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#141518]/90 text-white transition-colors hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#111216] sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <img
                src={lightboxMeta.imageSrc}
                alt={lightboxMeta.titleText}
                width={lightboxMeta.width}
                height={lightboxMeta.height}
                {...galleryLightboxImgProps()}
                className="h-auto max-h-[84vh] w-auto max-w-full rounded-xl object-contain"
              />

              {itemCount > 1 && (
                <button
                  type="button"
                  onClick={() => handleLightboxStep(1)}
                  {...ariaLabelAttr(cfg.nextAria)}
                  className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#141518]/90 text-white transition-colors hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#111216] sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
