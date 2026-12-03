import { useEffect, useSyncExternalStore } from "react";

export type Locale = "id" | "en";

const STORAGE_KEY = "bsk-locale";

let currentLocale: Locale = "id";
let storageHydrated = false;
const listeners = new Set<() => void>();

function syncDocumentMeta(next: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = next;
  document.title =
    next === "en"
      ? "BSK CUSTOM | Precision CB Bodywork & Frame Alignment"
      : "BSK CUSTOM | Spesialis Tata Body CB & Rangka Presisi";
}

export function setLocale(next: Locale): void {
  if (currentLocale !== next) {
    currentLocale = next;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage may be unavailable in private browsing contexts
      }
    }
    syncDocumentMeta(next);
    listeners.forEach((notify) => notify());
    return;
  }
  syncDocumentMeta(next);
}

export function toggleLocale(): void {
  setLocale(currentLocale === "id" ? "en" : "id");
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return "id";
}

export function useLocale(): Locale {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (storageHydrated || typeof window === "undefined") return;
    storageHydrated = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" && currentLocale !== "en") {
        currentLocale = "en";
        syncDocumentMeta("en");
        listeners.forEach((notify) => notify());
      } else {
        syncDocumentMeta(currentLocale);
      }
    } catch {
      syncDocumentMeta(currentLocale);
    }
  }, []);

  return value;
}

const EN_MAP: Record<string, string> = {
  // Navigation & Aria
  "Showcase": "Showcase",
  "Tentang": "About",
  "Layanan": "Services",
  "Galeri": "Gallery",
  "Testimoni": "Reviews",
  "Kontak": "Contact",
  "Konsultasi": "Consult",
  "Anatomi Presisi": "Frame Anatomy",
  "Layanan & Paket": "Services & Packages",
  "Galeri Unit": "Build Gallery",
  "Bengkel": "Workshop",
  "Ajukan Konsep": "Start a Build",
  "Menu": "Menu",
  "Buka menu navigasi": "Open navigation menu",
  "Tutup menu navigasi": "Close navigation menu",
  "Beranda BSK Custom": "BSK Custom Home",
  "Navigasi utama": "Primary navigation",
  "Navigasi seluler": "Mobile navigation",
  "BSK Custom - Tata Body CB": "BSK Custom - CB Bodywork",
  "Ganti ke Bahasa Inggris": "Switch to English",
  "Switch to Indonesian": "Switch to Indonesian",

  // Hero & Showcase Bikes
  "BSK CUSTOM": "BSK CUSTOM",
  "Tata Body CB & Rangka Presisi": "CB Bodywork & Precision Frame Alignment",
  "Penataan tangki, jok, subframe, dan kelurusan kaki-kaki motor klasik maupun harian. Rapi di mata, lurus saat dikendarai.":
    "Precision tank fitting, seat alignment, subframe welding, and wheel geometry for classic CB and daily custom builds.",
  "Konsultasi Konsep": "Consult Your Build",
  "Konsultasi Konsep Garapan": "Consult Your Build",
  "Lihat Detail Garapan": "View Build Gallery",
  "Motor Sebelumnya": "Previous Motorcycle",
  "Motor Berikutnya": "Next Motorcycle",
  "Kategori": "Category",
  "Basis": "Platform",
  "Aliran": "Build Type",
  "Fokus": "Focus",
  "Tata Body & Rolling Chassis": "Bodywork & Rolling Chassis",
  "Tata Body Mentahan Presisi": "Raw Frame Alignment",
  "Full Build Resto": "Full Build Restoration",
  "Full Build Racing Harian": "Daily Racing Herex Build",
  "Tata Body & Kaki-Kaki": "Bodywork & Suspension Setup",
  "Fitting tangki hitam lis emas, jok slim kotak, sok depan gold, dan senter as roda.":
    "Black-gold tank fitting, slim checkered seat, gold front fork, and axle alignment.",
  "Penataan tangki bahan primer, dudukan jok tipis presisi, subframe belakang, dan slebor chrome.":
    "Primer tank alignment, tight slim seat fitment, rear subframe, and chrome fender setup.",
  "Tata body utuh, bak mesin & begel chrome, shock tabung merah, rem cakram lebar depan.":
    "Complete bodywork, chrome engine cover & grab rail, reservoir shocks, wide front disc.",
  "Postur rangka herex harian, jok datar presisi, knalpot racing stainless, dan shock belakang kuning.":
    "Daily herex stance, flush flat seat, stainless racing exhaust, yellow twin shocks.",
  "Fitting tangki biru metalik, arm kotak kokoh, shock tabung, dan penyetelan kelurusan ban belakang.":
    "Metallic blue tank fitment, box swingarm, reservoir shock, and rear wheel centering.",

  // Services Bento Grid
  "LAYANAN BENGKEL & GARAPAN CUSTOM": "WORKSHOP & CUSTOM SERVICES",
  "Rapi di tata body.": "Clean in bodywork.",
  "Presisi di rangka & mesin.": "Precision in frame & engine.",
  "Konsultasi layanan ini": "Consult this service",
  "Custom Rangka & Subframe": "Custom Frame & Subframe",
  "Pembuatan dan perbaikan geometri rangka CB, GL, Megapro, hingga Tiger. Mulai dari potong-sambung subframe pipa seamless, las dudukan shock, sampai senter leher komstir agar lurus dikendarai.":
    "Frame geometry fabrication and correction for CB, GL, Megapro, and Tiger platforms. Covers seamless pipe subframe welding, shock mounts, and steering neck alignment.",
  "Potong & Sambung Subframe": "Subframe Cut & Weld",
  "Senter Komstir": "Steering Neck Alignment",
  "Las Pipa Tebal": "Seamless Tube Welding",
  "Konsultasi custom rangka": "Consult frame work",
  "Tata Body & Fitting": "Bodywork & Fitment",
  "Penataan set bodi proporsional tanpa celah renggang: tangki duduk rata, jok slim ngepress rangka, serta pemasangan slebor dan begel.":
    "Proportional body set fitment without gaps: level tank mounting, flush slim seat alignment, plus fender and grab rail setup.",
  "Fitting Tangki Rata": "Level Tank Fitment",
  "Jok Slim Rapi": "Flush Slim Seat",
  "Slebor & Begel": "Fenders & Grab Rail",
  "Konsultasi tata body": "Consult bodywork",
  "Rolling Chassis & Kaki-Kaki": "Rolling Chassis & Suspension",
  "Penyelarasan sektor kaki-kaki depan dan belakang: setel swingarm, dudukan cakram, kemiringan shock, dan senter jalur rantai serta as roda.":
    "Front and rear chassis alignment: swingarm setup, disc brake mounts, shock angle, chain tracking, and wheel centering.",
  "Senter As Roda": "Axle Centering",
  "Setel Swingarm": "Swingarm Alignment",
  "Jalur Rantai Lurus": "Straight Chain Line",
  "Konsultasi kaki-kaki": "Consult chassis setup",
  "Garap Mesin, Tune-Up & Herex": "Engine Build, Tune-Up & Herex",
  "Penanganan dapur pacu untuk kebutuhan harian tangguh maupun spek touring dan herex. Meliputi servis rutin, korek harian, setting rasio, setel klep, serta penataan karburator atau throttle body.":
    "Engine work for reliable daily riding, touring, or herex builds. Covers routine tune-ups, mild porting, gearbox setup, valve clearance, and carburetor or throttle body tuning.",
  "Tune-Up & Servis": "Engine Tune-Up",
  "Spek Harian / Herex": "Daily & Herex Specs",
  "Karbu & Klep": "Carb & Valve Tuning",
  "Konsultasi garap mesin": "Consult engine build",
  "Kelistrikan & Pengapian": "Electrical & Ignition",
  "Perakitan dan perapihan jalur kabel bodi tersembunyi agar rangka bersih, pengecekan pengapian, kiprok, hingga instalasi lampu stabil.":
    "Clean hidden wiring loom routing for an uncluttered frame, ignition diagnostics, regulator checks, and stable lighting setup.",
  "Kabel Bodi Rapi": "Hidden Wiring Loom",
  "Cek Pengapian": "Ignition Diagnostics",
  "Full DC & Lampu": "Full DC & Lighting",
  "Konsultasi kelistrikan": "Consult wiring work",
  "Rakitan Mentahan & Unit Utuh": "Raw & Complete Mechanical Assembly",
  "Perakitan motor dari rangka dasar sampai berdiri utuh siap jalan. Mencakup penataan braket, dudukan mesin, kelengkapan mekanis, dan pengecekan ulang sebelum turun jalan.":
    "Complete motorcycle assembly from bare frame to road-ready stance, including brackets, engine mounts, mechanical setup, and final inspection.",
  "Rakit Rolling Unit": "Rolling Unit Build",
  "Braket & Dudukan": "Brackets & Mounts",
  "Siap Turun Jalan": "Road-Ready Setup",
  "Konsultasi rakitan": "Consult assembly",

  // Gallery Header & 26 Slides
  "DOKUMENTASI GARAPAN NYATA": "REAL WORKSHOP ARCHIVE",
  "Galeri Unit & Rangka BSK": "BSK Frame & Build Gallery",
  "Semua": "All",
  "Rangka & Kaki-Kaki": "Frame & Chassis",
  "Unit & Proses Bengkel": "Complete Units & Bench",
  "Show Foto Penuh": "Full View",
  "Foto Sebelumnya": "Previous Photo",
  "Foto Berikutnya": "Next Photo",
  "Tutup preview foto": "Close photo preview",
  "CB Hitam Rolling Chassis": "Black CB Rolling Chassis",
  "Penataan rangka hitam, swingarm perak, dan shock tabung belakang di depan workshop BSK.":
    "Black frame setup, silver swingarm, and reservoir twin shocks at BSK workshop.",
  "Tata Body & Tangki Mentahan": "Raw Tank & Slim Seat Fitment",
  "Fitting tangki mentahan dengan jok slim datar dan kaki-kaki depan USD.":
    "Raw metal tank fitment paired with slim flat seat and USD front fork.",
  "Detail Kaki Belakang & Jok Slim": "Rear Stance & Flush Seat",
  "Jarak ban ke slebor belakang, shock gold, dan dudukan jok rata rangka.":
    "Rear tire-to-fender clearance, gold shocks, and flush seat frame mount.",
  "Rangka Mentahan & Subframe": "Raw Frame & Subframe Fabrication",
  "Penyelarasan rangka dasar, lengan ayun, dan dudukan shock ganda.":
    "Baseline frame alignment, swingarm setup, and twin shock mounts.",
  "Setelan Sok Depan & Cakram": "Front Fork & Wide Brake Setup",
  "Pemasangan shock gold, pelek jari-jari hitam, dan pengereman cakram lebar.":
    "Gold front fork alignment, black spoke rims, and wide front disc brake.",
  "CB 100 Black Gold Garapan BSK": "CB 100 Black Gold Workshop Build",
  "Rangka silver, tangki hitam lis emas, dan ruang mesin terbuka saat penyetelan.":
    "Silver frame, black-gold tank livery, and open engine bay during alignment.",
  "Rolling Chassis CB Raw Silver": "Raw Silver CB Rolling Chassis",
  "Pemasangan tangki mentahan rata komstir dengan jok slim dan kaki-kaki utuh.":
    "Level primer tank alignment with slim seat and complete front-rear suspension.",
  "Restomod CB Biru Muda": "Light Blue CB Restomod",
  "Rangka silver rapi dengan bodi biru metalik dan shock tabung belakang.":
    "Clean silver frame paired with metallic blue tank and rear reservoir shocks.",
  "Fitting Bodi Mentahan & Slebor": "Raw Tank & Contrast Fender Fitment",
  "Penataan postur rangka dengan tangki mentahan dan slebor depan kontras.":
    "Frame stance calibration with raw steel tank and front fender alignment.",
  "Setting Paddock & Pelek Jari-Jari": "Paddock Stand Wheel Centering",
  "Pengecekan kelurusan kaki-kaki belakang di atas standar paddock bengkel.":
    "Rear wheel centerline calibration checked directly on the workshop paddock stand.",
  "Detail Las Subframe & Dudukan Shock": "Subframe Weld & Shock Mount Detail",
  "Sambungan las pipa rangka dan bracket footstep yang kokoh dan simetris.":
    "Clean welded subframe pipe joints and symmetrical billet footpeg bracket.",
  "CB Biru Striping Putih Utuh": "Complete Blue CB Classic Unit",
  "Unit CB lengkap dengan mesin terpasang, rangka hitam rapi, dan bodi presisi.":
    "Running CB build with engine mounted, clean black frame, and tight body fitment.",
  "Kokpit Segitiga T & Setang": "CNC Triple Clamp & Handlebar",
  "Senter leher komstir, segitiga CNC silver, dan posisi setang proporsional.":
    "Steering stem alignment, CNC silver triple tree, and balanced handlebar stance.",
  "CB Hitam Striping Klasik": "Classic Black CB Chassis",
  "Tata body tangki hitam klasik dengan rangka krom dan dudukan jok slim.":
    "Classic black-striped tank fitment on polished frame rails with slim seat.",
  "Setup Shock Tabung & Footstep": "Reservoir Shock Angle & Footpeg",
  "Posisi kemiringan shock tabung belakang dan bracket footstep aluminium.":
    "Measured rear reservoir shock rake angle and aluminum rearset bracket.",
  "Komstir, Rangka Mentahan & Kaliper": "Steering Neck & Front Brake Caliper",
  "Geometri leher rangka depan berpadu kaliper rem depan dan cakram lebar.":
    "Raw steering neck gusset work paired with Brembo caliper and wide rotor.",
  "CB Biru Tua Rangka Silver": "Deep Blue CB Silver Frame",
  "Tata body rapi di atas rangka silver dengan shock depan emas.":
    "Tight bodywork alignment over silver-painted frame with gold front forks.",
  "Unit Jadi CB Tangki Oranye": "Complete Orange Tank CB Build",
  "Garapan lengkap bermesin tegak, knalpot stainless, dan shock gold siap jalan.":
    "Finished upright-engine CB build with stainless pipe and gold suspension.",
  "Trail KLX di Workshop BSK": "KLX Trail Setup at BSK",
  "Penanganan motor trail KLX dan setelan kaki-kaki di bengkel BSK Custom.":
    "Off-road trail bike and suspension servicing right inside BSK workshop.",
  "Pengerjaan Mesin & Kelistrikan": "Engine & Wiring Assembly",
  "Builder BSK Custom menyetel jalur kabel bodi dan ruang mesin CB oranye.":
    "BSK builder routing the wiring loom and dialing in the engine bay.",
  "Penyetelan Karbu & Sektor Mesin": "Carburetor & Engine Tuning",
  "Pemeriksaan area dapur pacu, pengapian, dan kelengkapan mesin harian.":
    "Detailed inspection of carburetor tuning, ignition, and daily engine readiness.",
  "CB Blue Track Chassis": "CB Blue Track Rolling Chassis",
  "Rangka silver rapi, tangki biru metalik, dan cover ban persiapan turun.":
    "Clean silver frame, metallic blue tank, and wheel-covered show preparation.",
  "Perakitan CB Raw Frame": "CB Raw Frame Bench Assembly",
  "Proses tata tangki mentahan dan subframe di area kerja dalam bengkel.":
    "Raw tank fitting and subframe welding right on the indoor workshop bay.",
  "Megapro / GL Herex Grafis": "Megapro / GL Daily Herex Build",
  "Postur herex harian lengkap mesin, knalpot racing stainless, dan bodi hitam.":
    "Daily herex stance complete with tuned engine, stainless pipe, and black livery.",
  "CB 100 Black Gold Chassis": "CB 100 Black Gold Frame Setup",
  "Unit rolling chassis tangki hitam lis emas berdiri di depan workshop BSK.":
    "Black-gold rolling chassis standing outside the BSK Custom bay.",
  "GL / CB Slate Blue Restomod": "GL / CB Slate Blue Restomod",
  "Unit lengkap striping merah dan bak mesin poles berdiri di workshop.":
    "Complete slate blue restomod with polished covers standing at the shop.",

  // Testimonials
  "CERITA DARI BENGKEL": "RIDER & WORKSHOP STORIES",
  "Kata Anak Motor.": "What Riders Say.",
  "Lempeng, Rapi, Enak Dipake.": "Straight, Tight, Road Ready.",
  "Testimoni pelanggan baris atas": "Customer testimonials top row",
  "Testimoni pelanggan baris bawah": "Customer testimonials bottom row",
  "Dulu pangkon tangki CB-ku ndongak, joknya juga renggang. Habis masuk BSK langsung rapet nempel rek, diajak lari kenceng tetep lempeng gak narik.":
    "My CB tank mount used to nose up with a huge seat gap. After BSK aligned it, the fitment sits tight and the bike tracks straight at speed.",
  "Las subframenya rapi pol mas, gak asal tempel. Dipake turing luar kota tetep anteng, dilihat dari samping juga makin mbois.":
    "The subframe welds are super clean and solid. Steady out on long rides, and the side stance looks sharp.",
  "Komstir sama arm belakang beneran disenter ulang di sini. Dulu motorku agak buang ke kiri, sekarang lepas stang bentar aja wis lurus anteng.":
    "Steering neck and swingarm centering were dialed back in properly. My bike used to pull left; now it tracks dead straight.",
  "Enak diajak rembukan konsep pas bawa part sendiri. Jok tipis sama slebornya pas bener gak ada celah, tinggal langsung naik cat.":
    "Easy to bounce ideas around even when bringing my own parts. Slim seat and rear fender sit flush with zero gap, ready for paint.",
  "Tadinya cuma mau tata bodi, eh sekalian tune-up harian juga. Setting karbu sama klepnya pas pol, tarikan bawahnya ngisi buat gas tipis-tipis.":
    "Came in just for bodywork and ended up getting a daily tune-up too. Carb and valve setup feels crisp right off idle.",
  "Kabel bodi dirapiin ngumpet di balik tangki cek gak semrawut. Kelistrikan aman, lampu terang, dibawa jalan malem udah gak was-was.":
    "Wiring loom tucked neatly under the tank so nothing looks messy. Solid electricals and bright headlight at night.",
  "As roda sama jalur rantai diukur teliti tenan di sini lur, bukan asal pasang. Setelan rantai enteng, ban belakang lempeng sejajar slebor.":
    "Front axle and chain tracking are measured carefully here, not slapped together. Adjusters turn smooth and the rear tire sits dead center.",
  "Pangkon shock dobelnya pas kiri-kanan rek. Buat boncengan tetep anteng gak oleng, tampilannya dapet, dipake harian juga nyaman pol.":
    "Twin shock mounts sit dead even left and right. Stable even riding two-up, looks clean, and rides comfortable every day.",

  // Contact & Location
  "KONTAK & KONSULTASI BENGKEL": "CONTACT & WORKSHOP CONSULTATION",
  "Hubungi BSK Custom": "Contact BSK Custom",
  "Mau tanya soal tata bodi, custom rangka, kaki-kaki, atau janjian mampir ke bengkel? Isi pesan singkat di samping atau langsung chat WhatsApp.":
    "Questions about bodywork, custom frames, suspension setup, or visiting the shop? Fill the quick form or reach us directly on WhatsApp.",
  "Konsultasi Garapan": "Build Consultation",
  "Tanya kecocokan tangki, jok, shock, atau rangka sebelum motor dibawa ke bengkel.":
    "Ask about tank, seat, shock, or frame fitment before bringing your bike to the shop.",
  "Cek Slot Bengkel": "Check Workshop Queue",
  "Pastikan jadwal dan kesiapan part lebih dulu via WA supaya pas datang langsung dikerjakan.":
    "Confirm workshop schedule and parts availability on WhatsApp before dropping by.",
  "Kunjungan Workshop": "Workshop Visit",
  "Mampir langsung cek kondisi komstir, arm, atau diskusi konsep langsung bareng mekanik.":
    "Stop by to inspect steering neck alignment, swingarm setup, or discuss build plans directly with the mechanic.",
  "Kirim Pesan Cepat": "Quick WhatsApp Brief",
  "Isi singkat lalu langsung teruskan ke WhatsApp admin.":
    "Fill out a quick note and send straight to our admin WhatsApp.",
  "Nama": "Name",
  "Nama kamu": "Your name",
  "Basis Motor": "Motorcycle Base",
  "Misal: CB 100 / GL": "e.g., CB 100 / GL",
  "Keperluan Garapan": "Work Needed",
  "Tata Body & Fitting Tangki-Jok": "Bodywork & Tank-Seat Fitment",
  "Garap Mesin & Tune-Up Herex": "Engine Build & Herex Tune-Up",
  "Kondisi / Catatan Motor": "Bike Condition / Notes",
  "Ceritakan kondisi motor sekarang atau ubahan yang diinginkan...":
    "Describe your current bike condition or custom build goals...",
  "Kirim via WhatsApp": "Send via WhatsApp",
  "Pesan siap dikirim:": "Ready to send:",
  "Buka WhatsApp Sekarang": "Open WhatsApp Now",
  "Peta lokasi bengkel BSK Custom": "BSK Custom workshop location map",
  "LOKASI WORKSHOP": "WORKSHOP LOCATION",
  "Mampir Langsung ke BSK Custom": "Visit BSK Custom Workshop",
  "Bisa bawa unit langsung ke bengkel untuk ukur rangka, fitting bodi, atau diskusi ubahan bareng mekanik. Gunakan pin Google Maps BSK CUSTOM di sebelah untuk rute tercepat.":
    "Bring your bike directly to the shop for frame checks, body fitting, or face-to-face planning with our builders. Use the BSK CUSTOM Google Maps pin for direct directions.",
  "Titik Lokasi Maps": "Google Maps Pin",
  "WhatsApp Admin": "Admin WhatsApp",
  "Jadwal Workshop": "Workshop Schedule",
  "Konfirmasi jadwal & antrean via WhatsApp sebelum datang.":
    "Confirm workshop hours and queue via WhatsApp before visiting.",
  "Buka di Google Maps": "Open in Google Maps",

  // Footer & Social Arias
  "Tata body rapi. Rangka presisi. Siap turun jalan.":
    "Clean bodywork. Precision frame alignment. Built for the road.",
  "Spesialis Tata Body CB & Rangka Presisi.":
    "CB Bodywork & Precision Frame Specialist.",
  "Kembali ke Atas": "Back to Top",
  "Chat WhatsApp": "WhatsApp Chat",
  "Rute Bengkel": "Workshop Directions",
  "Instagram BSK Custom": "BSK Custom Instagram",
  "TikTok BSK Custom": "BSK Custom TikTok",
  "WhatsApp BSK Custom": "BSK Custom WhatsApp",
  "Google Maps BSK Custom": "BSK Custom Google Maps",

  // About Section
  "Tentang BSK Custom": "About BSK Custom",
  "SPESIALIS TATA BODY CB & RANGKA PRESISI":
    "CB BODYWORK & PRECISION FRAME SPECIALIST",
  "Proses pengerjaan tata body dan perakitan rangka di bengkel BSK Custom":
    "Bodywork fitting and frame assembly process at BSK Custom workshop",
  "BSK Custom berfokus menangani tata body CB, perbaikan geometri rangka, dan penataan kaki-kaki motor klasik maupun harian. Setiap unit dikerjakan dengan pengukuran senter yang teliti, pengelasan matang, serta fitting tangki dan jok yang rapat agar tampilan motor rapi sekaligus stabil dikendarai.":
    "BSK Custom specializes in Honda CB bodywork, frame geometry correction, and suspension alignment for classic and daily custom motorcycles. Every unit goes through careful centering measurements, solid welding, and tight tank-to-seat fitment so it looks clean and tracks straight on the road.",
  "Senter Rangka & Komstir": "Frame & Steering Alignment",
  "Geometri leher komstir dan as roda diukur presisi agar motor stabil saat berkendara.":
    "Steering neck and axle geometry are measured precisely so the bike tracks straight at speed.",
  "Las Rapi & Kokoh": "Clean & Solid Welding",
  "Sambungan pipa subframe dikerjakan matang agar kuat untuk pemakaian harian maupun touring.":
    "Subframe pipe joints are welded cleanly for daily riding durability and long-distance touring.",
  "Fitting Tanpa Celah": "Zero-Gap Fitment",
  "Pertemuan tangki, jok, dan slebor ditata proporsional tanpa celah renggang.":
    "Tank, seat, and fender junctions are aligned proportionally without awkward gaps.",
};

export function tr(key: string, locale: Locale): string {
  if (locale === "id") return key;
  return EN_MAP[key] ?? key;
}
