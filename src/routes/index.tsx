import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";
import openingCSS from "../styles/opening.css?raw";
import { OPENING_ROLL_MS, OPENING_PAUSE_MS, OPENING_ZOOM_MS, OPENING_TOTAL_MS } from "../lib/portfolio-motion";
import editorial01 from "../assets/editorial/editorial-01-00.jpg.asset.json";
import editorial02 from "../assets/editorial/editorial-02-00.jpg.asset.json";
import editorial03 from "../assets/editorial/editorial-03-00.jpg.asset.json";
import editorial04 from "../assets/editorial/editorial-04-00.jpg.asset.json";
import editorial05 from "../assets/editorial/editorial-05-00.jpg.asset.json";
import editorial06 from "../assets/editorial/editorial-06-00.jpg.asset.json";
import editorial07 from "../assets/editorial/editorial-07-00.jpg.asset.json";
import editorial08 from "../assets/editorial/editorial-08-00.jpg.asset.json";
import editorial09 from "../assets/editorial/editorial-09-00.jpg.asset.json";
import editorial10 from "../assets/editorial/editorial-10-00.jpg.asset.json";
import editorial11 from "../assets/editorial/editorial-11-00.jpg.asset.json";
import editorial12 from "../assets/editorial/editorial-12-00.jpg.asset.json";

const editorialImages = [editorial01.url, editorial02.url, editorial03.url, editorial04.url, editorial05.url, editorial06.url, editorial07.url, editorial08.url, editorial09.url, editorial10.url, editorial11.url, editorial12.url];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Manya Jayabalan — Brand Strategy Portfolio" },
    { name: "description", content: "Manya Jayabalan explores consumer psychology, culture and brand strategy through six studies of identity, desire and perceived value." },
    { property: "og:title", content: "Manya Jayabalan — Brand Strategy Portfolio" },
    { property: "og:description", content: "Six studies exploring the intersection of consumer psychology, culture and brand strategy." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const enterPortfolio = useCallback(() => setEntered(true), []);
  useEffect(() => {
    if (!entered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main .reveal-text, main .photo-slide, #approach > div > h2, #about p, #contact p, #contact li"))
      .filter((element) => !element.parentElement?.closest(".reveal-text"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        const image = element.querySelector("img");
        const show = () => element.classList.add("motion-in");
        if (image && !image.complete) void image.decode().catch(() => {}).then(show);
        else show();
        observer.unobserve(element);
      }
    }, { threshold: 0.05 });
    for (const element of elements) {
      element.classList.add("motion-ready");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of elements) element.classList.remove("motion-ready", "motion-in");
    };
  }, [entered]);
  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{openingCSS}</style>
      <PortfolioOpening onEntered={enterPortfolio} />
      <main className={entered ? "portfolio-entered" : "portfolio-waiting"}>
        <div className={"fixed left-0 top-0 z-[60] h-[3px] w-full \x6frigin-left \x73cale-x-0 \x62g-paper \x6dix-blend-difference"} style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
        <header className={"fixed \x69nset-x-0 top-0 z-50 text-paper \x6dix-blend-difference"}>
          <nav className="flex items-center justify-between gap-4 px-5 py-4 font-sans text-[10px] font-light uppercase tracking-[0.12em] sm:px-10 sm:py-6 sm:text-xs sm:tracking-[0.22em]" aria-label="Main">
            <a className={"\x75nderline-offset-4 \x68over:\x75nderline"} href="#index">Index</a>
            <ul className="flex gap-3 sm:gap-8">
              <li>
                <a className={"\x75nderline-offset-4 \x68over:\x75nderline"} href="#work">Work</a>
              </li>
              <li>
                <a className={"\x75nderline-offset-4 \x68over:\x75nderline"} href="#about">About</a>
              </li>
              <li>
                <a className={"\x75nderline-offset-4 \x68over:\x75nderline"} href="#approach">Approach</a>
              </li>
              <li>
                <a className={"\x75nderline-offset-4 \x68over:\x75nderline"} href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </header>
        <ImportedSectionManyaJayabalan />
        <section className={"paper lace-page \x73croll-mt-0 px-5 py-24 sm:px-10 sm:py-36"} id="about">
          <div className="full-page-lace" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">§ About</p>
            </div>
            <div className="lg:col-span-9 is-in">
              <h2 className={"\x66ont-serif text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[0.98] tracking-[-0.02em]"}>
                <span className="block overflow-hidden">
                  <span className="reveal-text block"><MovingWords text="Brands sell objects." /></span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-text block italic"><MovingWords text="People buy meaning." /></span>
                </span>
              </h2>
              <div className={"reveal-text mt-12 grid gap-8 \x62order-t \x62order-ink/\x320 pt-10 font-sans text-base font-light leading-[1.8] tracking-[0.01em] text-charcoal sm:grid-cols-2 \x73m:\x74ext-[\x31.\x305rem]"}>
                <p>I’m Manya Jayabalan. I’m interested in how brands shape identity, influence perception and create meaning through the products they sell.</p>
                <p>My work explores the intersection of consumer psychology, culture and brand strategy — from the desire to belong or stand apart, to the stories that make certain objects feel valuable.</p>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionIdentityArchive />
        <ImportedSectionPsychologyCultureStrategy />
        <ImportedSectionLetSTalkmeaning />
      </main>
      <ImportedAsideEditWithLovable />
      <ImportedAsideEditWithLovable2 />
    </>
  );
}

function PortfolioOpening({ onEntered }: { onEntered: () => void }) {
  const [phase, setPhase] = useState("rolling");
  const landingTile = useRef<HTMLElement>(null);
  const [tileBounds, setTileBounds] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onEntered();
      return;
    }
    const pause = window.setTimeout(() => {
      const bounds = landingTile.current?.getBoundingClientRect();
      if (bounds) setTileBounds({ left: bounds.left, top: bounds.top, width: bounds.width, height: bounds.height });
      setPhase("paused");
    }, OPENING_ROLL_MS);
    const zoom = window.setTimeout(() => setPhase("zooming"), OPENING_ROLL_MS + OPENING_PAUSE_MS);
    const reveal = window.setTimeout(() => setPhase("revealing"), OPENING_ROLL_MS + OPENING_PAUSE_MS + OPENING_ZOOM_MS);
    const done = window.setTimeout(() => { setPhase("done"); onEntered(); }, OPENING_TOTAL_MS);
    return () => { window.clearTimeout(pause); window.clearTimeout(zoom); window.clearTimeout(reveal); window.clearTimeout(done); };
  }, [onEntered]);
  if (phase === "done") return null;
  return (
    <div className={`portfolio-opening opening-${phase}`} role="button" tabIndex={0}
      aria-label="Enter Manya Jayabalan’s portfolio" data-opening-phase={phase}
      style={{ "--opening-zoom-duration": `${OPENING_ZOOM_MS}ms`, "--opening-roll-duration": `${OPENING_ROLL_MS}ms` } as CSSProperties}
      onClick={() => { setPhase("done"); onEntered(); }}
      onKeyDown={(event) => { if (["Enter", " ", "Escape"].includes(event.key)) { event.preventDefault(); setPhase("done"); onEntered(); } }}>
      <div className="opening-scene" aria-hidden="true">
        {Array.from({ length: 8 }, (_, row) => (
          <div className={`opening-row opening-row-${row}`} key={row}>
            {Array.from({ length: row === 3 ? 9 : 8 }, (_, col) => {
              const index = row * 8 + col;
              const frame = String((index % 36) + 1).padStart(2, "0");
              const isLanding = row === 3 && col === 4;
              const image = isLanding ? "/site-assets/07e0443d0bf71256.jpg" : index % 2 === 0 ? editorialImages[(index / 2) % editorialImages.length] : `/site-assets/opening-${frame}.webp`;
              return <figure ref={isLanding ? landingTile : undefined} className={`opening-still${isLanding ? " opening-landing-tile" : ""}`} key={`${row}-${col}`}><img src={image} alt="" decoding="async" loading="eager" draggable={false} /><span className="opening-frame-number">{frame}</span></figure>;
            })}
          </div>
        ))}
      </div>
      {tileBounds && <div className="opening-destination" aria-hidden="true" style={{ "--tile-left": `${tileBounds.left}px`, "--tile-top": `${tileBounds.top}px`, "--tile-width": `${tileBounds.width}px`, "--tile-height": `${tileBounds.height}px` } as CSSProperties}><img className="archive" src="/site-assets/07e0443d0bf71256.jpg" alt="" /><div className="opening-destination-shade" /></div>}
    </div>
  );
}

function MovingWords({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.unobserve(element);
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <span ref={ref} className={`motion-line${visible ? " is-visible" : ""}`}>{text.split(" ").map((word, index) => <span className="motion-word" key={`${word}-${index}`} style={{ "--word-order": index } as CSSProperties}>{word}{" "}</span>)}</span>;
}

function ImportedSectionManyaJayabalan() {
  return (
    <section className={"relative grid h-[100svh] place-items-center overflow-hidden \x62g-ink text-paper"} id="index">
      <div className="absolute inset-0">
        <img className="archive drift h-full w-full object-cover opacity-70" src="/site-assets/07e0443d0bf71256.jpg" alt="Figure in dark layers leaning against a ruined stone wall" fetchPriority="high" />
        <div className={"absolute inset-0 \x62g-ink/\x345"} />
      </div>
      <div className="grain absolute inset-0" />
      <div className="orbit-wrap relative z-10 flex aspect-square w-[min(94vw,82svh)] items-center justify-center">
        <ul className="orbit absolute inset-0" aria-label="Selected work">
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(-90deg) translateX(var(--r)) rotate(90deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "0s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#matieres-fecales">Cultural Currency</a>
                </span>
              </span>
            </span>
          </li>
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(-30deg) translateX(var(--r)) rotate(30deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "-3s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#aesop">Perceived Control</a>
                </span>
              </span>
            </span>
          </li>
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(30deg) translateX(var(--r)) rotate(-30deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "-6s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#concept">Chroma Intelligence</a>
                </span>
              </span>
            </span>
          </li>
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(90deg) translateX(var(--r)) rotate(-90deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "-9s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#anti-fashion">Anti-Fashion</a>
                </span>
              </span>
            </span>
          </li>
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(150deg) translateX(var(--r)) rotate(-150deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "-12s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#dom-perignon">Timelessness</a>
                </span>
              </span>
            </span>
          </li>
          <li className="absolute left-1/2 top-1/2" style={{ transform: "rotate(210deg) translateX(var(--r)) rotate(-210deg)" }}>
            <span className={"block \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"}>
              <span className="orbit-spin block">
                <span className="orbit-label block" style={{ animationDelay: "-15s" } as CSSProperties}>
                  <a className={"block w-[4.6rem] text-center leading-tight \x62order \x62order-paper/\x30 px-1 py-1 font-sans text-[8px] uppercase tracking-[0.16em] [text-indent:0.16em] transition \x68over:\x62order-paper \x68over:\x62g-paper hover:text-ink sm:w-[11rem] sm:px-2 sm:text-sm sm:tracking-[0.25em] sm:[text-indent:0.25em]"} href="#erd">Attention Economy</a>
                </span>
              </span>
            </span>
          </li>
        </ul>
        <div className={"pointer-events-none absolute inset-[13%] rounded-full \x62order \x62order-paper/\x325"} aria-hidden="true" />
        <div className="relative text-center">
          <h1 className={"\x66ont-display text-[min(6.5vw,7.5svh,6.5rem)] font-normal uppercase leading-[0.9] tracking-[0.04em] [text-indent:0.04em]"}>
            <span className="block overflow-hidden">
              <span className="rise" style={{ animationDelay: "0.15s", transform: "translateY(0px)" } as CSSProperties}>Manya</span>
            </span>
            <span className="block overflow-hidden">
              <span className="rise" style={{ animationDelay: "0.3s", transform: "translateY(0px)" } as CSSProperties}>Jayabalan</span>
            </span>
          </h1>
          <p className="portfolio-subtitle fade-in" style={{ animationDelay: "0.8s", opacity: "1" } as CSSProperties}>Brand strategy portfolio</p>
        </div>
      </div>
      <div className={"absolute \x69nset-x-0 bottom-0 z-10 flex items-end justify-end px-5 pb-5 font-sans text-[10px] font-light uppercase tracking-[0.25em] sm:px-10 sm:pb-8 sm:text-xs"}>
        <a className={"shrink-0 \x68over:\x75nderline"} href="#about">Scroll to explore ↓</a>
      </div>
    </section>
  );
}

function ImportedSectionIdentityArchive() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="paper lace-page relative px-5 pb-12 pt-24 sm:px-10 sm:pb-16 sm:pt-32 is-in">
        <div className={"mx-auto max-w-7xl \x62order-b \x62order-ink/\x320 pb-6"}>
          <h2 className={"reveal-text \x66ont-serif text-[clamp(2.4rem,8vw,6.5rem)] font-light uppercase leading-[0.95] tracking-[0.01em]"} id="work-title"><MovingWords text="Identity Archive" /></h2>
        </div>
      </div>
      <article className={"paper text-ink \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="matieres-fecales" aria-labelledby="matieres-fecales-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-ink pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 01</span>
            <span className="text-right">Social identity, representation and belonging</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className="relative overflow-hidden lg:col-span-7">
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">Cultural Relevance as a Luxury Strategy</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="matieres-fecales-title"><MovingWords text="Matières Fécales" /></h3>
                <p className={"mt-8 max-w-xl \x66ont-serif text-2xl font-light italic leading-snug sm:text-3xl"}>What happens when a luxury label sells a point of view on the world, not just clothes?</p>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Social identity, representation and belonging</p>
              </div>
              <div className={"curtain \x74o-left absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
            <div className="lg:col-span-5">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(-101%, 0)", "--out": "translate(-101%, 0)", "--dur": "1.0s", "--delay": "0.5s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -52.8px, 0px)" }} src="/site-assets/dc621fa40698e6c6.jpg" alt="Matières Fécales editorial: a figure in a sculptural gown beside a seated figure" loading="lazy" data-site-import-responsive="100" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Uses cultural relevance as a key positioning strategy, releasing collections that reflect the social and political climate around them.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Its The 1% and The 99% collections connect with conversations around extreme wealth, growing class divisions and the struggles of ordinary people.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">By translating social tensions into fashion, the brand can make people feel seen, understood and represented.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">It challenges the exclusivity traditionally associated with luxury, giving people who feel disconnected from the industry a sense of belonging.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Consumers are not only buying clothes, but buying into a perspective that reflects their own frustrations or values.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-ink pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x66ont-serif text-2xl font-light leading-snug sm:text-3xl"}>Cultural frustration can become a way for a brand to build identity and emotional connection.</p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-12">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] lg:col-span-6 is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(101%, 0)", "--out": "translate(0, -101%)", "--dur": "1.5s", "--delay": "0.3s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -23.7px, 0px)" }} src="/site-assets/b17123ea38df7237.jpg" alt="Matières Fécales runway look with platinum hair and a white shirt over a full skirt" loading="lazy" data-site-import-responsive="131" />
                </div>
              </div>
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[3/4] \x74ranslate-y-12 lg:col-span-4 \x6cg:\x63ol-start-8 is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, 101%)", "--out": "translate(undefined)", "--dur": "0.6s", "--delay": "-0.5s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -66.4px, 0px)" }} src="/site-assets/d6b66d82d12ca9ea.jpg" alt="Figure in dark layers against a ruined stone wall" loading="lazy" data-site-import-responsive="134" />
                </div>
              </div>
            </div>
            <p className="mt-16 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-60">Imagery: Matières Fécales. Reference only — not original work.</p>
          </div>
        </div>
      </article>
      <article className={"grain \x62g-ink text-paper \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="aesop" aria-labelledby="aesop-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-paper pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 02</span>
            <span className="text-right">Illusion of control and perceived competence</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className={"relative overflow-hidden lg:col-span-7 \x6cg:\x6frder-2"}>
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">The Luxury of Knowing</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="aesop-title"><MovingWords text="Aesop" /></h3>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Illusion of control and perceived competence</p>
              </div>
              <div className={"curtain \x74o-right absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
            <div className={"lg:col-span-5 \x6cg:\x6frder-1"}>
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, 101%)", "--out": "translate(101%, 0)", "--dur": "1.3s", "--delay": "0.2s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -62.1px, 0px)" }} src="/site-assets/49db1ee200ae24b9.jpg" alt="Aesop store interior with a stone basin and warm plaster walls" loading="lazy" data-site-import-responsive="152" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Thesis — Aesop intellectualises consumption. Buying feels like an informed choice, and that feeling can read as luxury.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Mechanism — Ingredient lists, literary references, considered product language and distinctive store architecture reduce uncertainty when choosing.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Concept — Illusion of control: the feeling that you understand the choice and are making it on your own terms.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Why it works — Buyers can feel informed rather than persuaded.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Opportunity — Invite customers deeper into the brand's thinking so their sense of control feels earned.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>06</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Tension — As the brand grows, it must protect the specificity and credibility that make its world distinctive.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-paper pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x66ont-serif text-3xl font-normal italic leading-tight sm:text-4xl"}>“A brand can make the act of choosing feel like a reflection of the consumer's knowledge and taste.”</p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-12">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink col-span-2 aspect-[16/10] lg:col-span-8 \x6cg:\x63ol-start-3 is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, -101%)", "--out": "translate(0, 101%)", "--dur": "1.2s", "--delay": "0.2s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -30.6px, 0px)" }} src="/site-assets/e7b68d42b6a6c099.jpg" alt="Aesop store interior lined with amber bottles on dark shelving" loading="lazy" data-site-import-responsive="187" />
                </div>
              </div>
            </div>
            <p className="mt-16 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-60">Imagery: Aesop. Reference only — not original work.</p>
          </div>
        </div>
      </article>
      <article className={"paper text-ink \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="concept" aria-labelledby="concept-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-ink pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 03</span>
            <span className="text-right">Need for uniqueness, ritual and effort justification</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className="relative overflow-hidden lg:col-span-12">
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">Original brand concept — an adaptive concealer</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="concept-title"><MovingWords text="Chroma Intelligence" /></h3>
                <p className="mt-8 max-w-lg font-sans text-xs font-light uppercase leading-loose tracking-[0.2em] sm:text-sm">What if the thing people are asked to hide became the starting point of luxury?</p>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Need for uniqueness, ritual and effort justification</p>
              </div>
              <div className={"curtain \x74o-left absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Concept — A colour-adapting concealer for people with hyperpigmentation, built around turning skincare into an intentional ritual.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Customer — People often underserved by shade ranges, or made to feel their skin needs to be hidden.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Product idea — Adapts to the customer's skin tone, with treatment ingredients intended to support skin over time. A concept, not a proven product claim.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Distribution — In-store only. The effort of visiting becomes part of the ritual.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Experience — An AI-assisted skin scan informs a personalised recommendation, making the customer an active participant. Not a medical diagnosis.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>06</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Mission — Normalise skin differences by making them the starting point for a premium experience.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>07</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Psychology — Need for uniqueness explains the appeal of customisation; ritual and effort justification help explain how participation may increase perceived value.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-ink pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x66ont-serif text-2xl font-light leading-snug sm:text-3xl"}>The brand reframes a problem people are often asked to conceal as the starting point for a personalised, considered experience.</p>
              </div>
            </div>
          </div>
          <div className="mt-20" />
        </div>
      </article>
      <article className={"grain \x62g-ink text-paper \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="anti-fashion" aria-labelledby="anti-fashion-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-paper pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 04</span>
            <span className="text-right">Optimal distinctiveness</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className="relative overflow-hidden lg:col-span-7">
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">Anti-fashion</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="anti-fashion-title"><MovingWords text="Belonging Through Rebellion" /></h3>
                <p className="mt-5 font-sans text-sm font-light uppercase tracking-[0.15em]">Rick Owens · Comme des Garçons · Maison Margiela · Junya Watanabe</p>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Optimal distinctiveness — to feel different while still belonging</p>
              </div>
              <div className={"curtain \x74o-left absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
            <div className="lg:col-span-5">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(-101%, 0)", "--out": "translate(undefined)", "--dur": "0.6s", "--delay": "0.0s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -75.5px, 0px)" }} src="/site-assets/c14948a1a0dc4285.jpg" alt="Runway look: a hooded, draped grey garment against carved stone" loading="lazy" data-site-import-responsive="255" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">These brands build worlds around rejecting conventional beauty standards, social expectations and traditional ideas of fashion.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Rather than simply selling clothes, they create shared identities for people who feel disconnected from mainstream culture.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Unconventional designs let individuals express difference while finding belonging among people with similar values.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">A psychological contradiction: wanting to be different while still wanting to belong.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Their aesthetics become recognisable signs of shared values, making the brand part of the consumer's identity.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-paper pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x66ont-serif text-3xl font-normal italic leading-tight sm:text-4xl"}>“The desire to be different can itself become the foundation of a community.”</p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <div>
              <p className="mb-4 font-sans text-[10px] font-light uppercase tracking-[0.3em]">Visual essay — scroll sideways →</p>
              <div className={"-mx-5 flex \x73nap-x \x73nap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:-mx-10 sm:px-10"} tabIndex={0} aria-label="Anti-fashion image sequence">
                <figure className={"shrink-0 \x73nap-start w-[62vw] sm:w-[22rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[2/3] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, -101%)", "--out": "translate(undefined)", "--dur": "0.5s", "--delay": "-0.2s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/c473a1dc06b189d6.jpg" alt="Black and white portrait with an oversized angular black headpiece" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 01</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start mt-16 w-[70vw] sm:w-[26rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[3/4] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(-101%, 0)", "--out": "translate(0, 101%)", "--dur": "1.1s", "--delay": "0.4s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/5f8dcd626c85cf25.jpg" alt="Back of a blonde wig with a numbered label tag" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 02</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start w-[62vw] sm:w-[22rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[2/3] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, -101%)", "--out": "translate(undefined)", "--dur": "0.6s", "--delay": "-0.3s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/8c51a2b0b6cd565f.jpg" alt="Model in voluminous glossy black outerwear with dramatic hair" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 03</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start w-[62vw] sm:w-[22rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[3/4] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(101%, 0)", "--out": "translate(-101%, 0)", "--dur": "1.0s", "--delay": "0.5s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/f645427ef3369bd6.jpg" alt="Runway look: structured black jacket over a full tulle skirt" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 04</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start mt-16 w-[70vw] sm:w-[26rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[2/3] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, 101%)", "--out": "translate(0, 101%)", "--dur": "1.2s", "--delay": "0.5s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/8244a2d1f73d26f3.jpg" alt="Model in layered black leather with spiked hair" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 05</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start w-[62vw] sm:w-[22rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[3/4] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, -101%)", "--out": "translate(undefined)", "--dur": "0.3s", "--delay": "-0.3s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/51b07f581ade14d3.jpg" alt="Runway look: military jacket and tall boots amid smoke" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 06</figcaption>
                </figure>
                <figure className={"shrink-0 \x73nap-start w-[62vw] sm:w-[22rem]"}>
                  <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[2/3] is-in"}>
                    <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(101%, 0)", "--out": "translate(undefined)", "--dur": "0.3s", "--delay": "-0.2s" } as CSSProperties}>
                      <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} src="/site-assets/5d81ec2d5497a17c.jpg" alt="Runway moment: one model carried across the catwalk" loading="lazy" />
                    </div>
                  </div>
                  <figcaption className="mt-2 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-70">Fig. 07</figcaption>
                </figure>
              </div>
            </div>
            <p className="mt-16 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-60">Imagery: Rick Owens · Comme des Garçons · Maison Margiela · Junya Watanabe. Reference only — not original work.</p>
          </div>
        </div>
      </article>
      <article className={"paper text-ink \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="dom-perignon" aria-labelledby="dom-perignon-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-ink pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 05</span>
            <span className="text-right">Perceived value, scarcity and the meaning attached to time</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className="relative overflow-hidden lg:col-span-7">
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">The Philosophy of Time as the Ultimate Luxury</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="dom-perignon-title"><MovingWords text="Dom Pérignon" /></h3>
                <p className={"mt-8 max-w-xl \x66ont-serif text-2xl font-light italic leading-snug sm:text-3xl"}>How do you put a price on something no one can buy back?</p>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Perceived value, scarcity and the meaning attached to time</p>
              </div>
              <div className={"curtain \x74o-left absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
            <div className="lg:col-span-5">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(-101%, 0)", "--out": "translate(0, 101%)", "--dur": "1.7s", "--delay": "0.2s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -35.3px, 0px)" }} src="/site-assets/cf7bcc943f6b679a.jpg" alt="Dom Pérignon bottle lit dramatically" loading="lazy" data-site-import-responsive="339" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Dom Pérignon builds its luxury positioning around the idea that good things take time.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Vintage champagne reflects patience, craftsmanship and ageing, turning time into a symbol of exclusivity.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Time is a non-renewable resource: it cannot be bought back or recreated.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Years of ageing and refinement give consumers a story to attach to the product.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-ink py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Time becomes part of perceived value and supports premium positioning.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-ink pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x62order-t pt-4 \x66ont-serif text-lg font-light italic leading-relaxed sm:text-xl"}>Luxury can be created by assigning value to something intangible, like time.</p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[16/10] lg:col-span-12 is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(101%, 0)", "--out": "translate(0, -101%)", "--dur": "1.1s", "--delay": "0.3s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -57.8px, 0px)" }} src="/site-assets/c8beb5325086eb03.jpg" alt="Two glasses of champagne against a weathered stone wall" loading="lazy" data-site-import-responsive="370" />
                </div>
              </div>
            </div>
            <p className="mt-16 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-60">Imagery: Dom Pérignon. Reference only — not original work.</p>
          </div>
        </div>
      </article>
      <article className={"grain \x62g-ink text-paper \x73croll-mt-0 overflow-hidden px-5 py-20 sm:px-10 sm:py-32"} id="erd" aria-labelledby="erd-title">
        <div className="mx-auto max-w-7xl">
          <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-paper pb-3 font-sans text-[11px] font-light uppercase tracking-[0.3em]"}>
            <span>Study № 06</span>
            <span className="text-right">Attention, expectation violation and group identity</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12 is-in">
            <div className={"relative overflow-hidden lg:col-span-7 \x6cg:\x6frder-2"}>
              <div className="reveal-text py-2">
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em] opacity-70">Shock Value in the Attention Economy</p>
                <h3 className={"mt-4 \x66ont-serif text-[clamp(2.8rem,8vw,7rem)] font-normal leading-[0.85] tracking-tight"} id="erd-title"><MovingWords text="Enfants Riches Déprimés" /></h3>
                <p className="mt-6 font-sans text-sm font-light uppercase tracking-[0.15em]"><span className="opacity-60">Psychological lens — </span>Attention, expectation violation and group identity</p>
              </div>
              <div className={"curtain \x74o-right absolute inset-0 overflow-hidden \x62g-charcoal"} />
            </div>
            <div className={"lg:col-span-5 \x6cg:\x6frder-1"}>
              <div className={"photo-slide group relative overflow-hidden \x62g-ink aspect-[4/5] is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, 101%)", "--out": "translate(0, 101%)", "--dur": "1.1s", "--delay": "0.0s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -52.5px, 0px)" }} src="/site-assets/f59af86de0b2038f.jpg" alt="Marilyn Manson on the Enfants Riches Déprimés runway" loading="lazy" data-site-import-responsive="388" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-7">
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>01</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Uses shock, controversy and provocative imagery to stand out in an overcrowded media landscape.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>02</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Marilyn Manson's appearance at its Fall/Winter 2026 show on International Women's Day created a provocative contrast and sparked discussion.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>03</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Unexpected choices challenge expectations and can make people talk about and share the brand.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>04</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Shock can create initial attention, but a consistent rebellious identity gives people a reason to stay interested.</p>
                </div>
              </li>
              <li>
                <div className={"grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 \x62order-t \x62order-paper py-5 is-in"}>
                  <span className={"reveal-text \x66ont-serif text-xl font-normal italic"}>05</span>
                  <p className="reveal-text font-sans text-base font-light leading-relaxed sm:text-lg">Consumers who relate to the worldview may become emotionally invested, creating a cult-like following.</p>
                </div>
              </li>
            </ol>
            <div className="lg:col-span-5 lg:pt-6 is-in">
              <div className={"reveal-text \x62order-l-4 \x62order-paper pl-6 \x6cg:\x73ticky lg:top-28"}>
                <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">My interpretation</p>
                <p className={"mt-4 \x66ont-serif text-2xl font-light leading-snug sm:text-3xl"}>Shock can get attention, but a recognisable identity is what can turn attention into loyalty.</p>
                <p className="mt-6 font-sans text-xs font-light uppercase leading-relaxed tracking-[0.12em] opacity-70">⚑ To verify before publishing: exact show details and context. Allegations about any individual are not presented here as established fact, and controversy does not automatically create positive brand value.</p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-12">
              <div className={"photo-slide group relative overflow-hidden \x62g-ink col-span-2 aspect-[16/10] lg:col-span-8 \x6cg:\x63ol-start-3 is-in"}>
                <div className="photo-slide-img pointer-events-none absolute inset-0 overflow-hidden" style={{ "--from": "translate(0, -101%)", "--out": "translate(-101%, 0)", "--dur": "1.6s", "--delay": "0.1s" } as CSSProperties}>
                  <img className={"archive h-[115%] w-full \x2dtranslate-y-[\x36%] object-cover"} style={{ transform: "translate3d(0px, -28.7px, 0px)" }} src="/site-assets/8e757e8b140dd276.jpg" alt="Figure in a long dark coat beside a fire and a stone ruin" loading="lazy" data-site-import-responsive="420" />
                </div>
              </div>
            </div>
            <p className="mt-16 font-sans text-[10px] font-light uppercase tracking-[0.25em] opacity-60">Imagery: Enfants Riches Déprimés. Reference only — not original work.</p>
          </div>
        </div>
      </article>
    </section>
  );
}

function ImportedSectionPsychologyCultureStrategy() {
  return (
    <section className={"grain \x62g-ink px-5 py-24 text-paper sm:px-10 sm:py-36"} id="approach">
      <div className="mx-auto max-w-7xl">
        <p className="font-sans text-xs font-light uppercase tracking-[0.3em]">§ Approach</p>
        <h2 className={"mt-6 max-w-4xl \x66ont-serif text-[clamp(2.4rem,6vw,5.5rem)] font-normal leading-[0.9]"}>Psychology <span className="italic">×</span> culture <span className="italic">×</span> strategy.</h2>
        <ol className={"mt-16 grid gap-px \x62g-paper/\x330 md:grid-cols-3"}>
          <li className={"\x62g-ink"}>
            <div className="relative h-full overflow-hidden p-6 sm:p-10 is-in">
              <div className="reveal-text" style={{ transitionDelay: "0.4s" }}>
                <span className={"\x66ont-serif text-6xl font-normal italic"}>I</span>
                <h3 className="mt-6 font-sans text-xl font-normal uppercase tracking-[0.15em]"><MovingWords text="Ask" /></h3>
                <p className={"mt-4 font-sans text-lg font-light leading-relaxed \x74ext-paper/\x380"}>Start with a question: why do people choose, desire or identify with something?</p>
              </div>
              <div className={"curtain \x74o-right absolute inset-0 \x62g-charcoal"} style={{ transitionDelay: "0s" }} />
            </div>
          </li>
          <li className={"\x62g-ink"}>
            <div className="relative h-full overflow-hidden p-6 sm:p-10 is-in">
              <div className="reveal-text" style={{ transitionDelay: "0.55s" }}>
                <span className={"\x66ont-serif text-6xl font-normal italic"}>II</span>
                <h3 className="mt-6 font-sans text-xl font-normal uppercase tracking-[0.15em]"><MovingWords text="Look closer" /></h3>
                <p className={"mt-4 font-sans text-lg font-light leading-relaxed \x74ext-paper/\x380"}>Study the psychological and cultural forces behind that behaviour — identity, belonging, status, uncertainty.</p>
              </div>
              <div className={"curtain \x74o-right absolute inset-0 \x62g-charcoal"} style={{ transitionDelay: "0.15s" }} />
            </div>
          </li>
          <li className={"\x62g-ink"}>
            <div className="relative h-full overflow-hidden p-6 sm:p-10 is-in">
              <div className="reveal-text" style={{ transitionDelay: "0.7s" }}>
                <span className={"\x66ont-serif text-6xl font-normal italic"}>III</span>
                <h3 className="mt-6 font-sans text-xl font-normal uppercase tracking-[0.15em]"><MovingWords text="Translate" /></h3>
                <p className={"mt-4 font-sans text-lg font-light leading-relaxed \x74ext-paper/\x380"}>Turn the observation into a brand strategy or positioning opportunity. Interpretations, not proven findings.</p>
              </div>
              <div className={"curtain \x74o-right absolute inset-0 \x62g-charcoal"} style={{ transitionDelay: "0.3s" }} />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionLetSTalkmeaning() {
  return (
    <section className="paper lace-page flex min-h-[100svh] flex-col px-5 pb-8 pt-24 sm:px-10 sm:pt-32" id="contact">
      <div className="full-page-lace" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div className={"flex items-baseline justify-between \x62order-b-2 \x62order-ink pb-4 font-sans text-xs font-light uppercase tracking-[0.3em]"}>
          <span>§ Contact</span>
          <span>Correspondence</span>
        </div>
        <div className="py-10 sm:py-16 is-in">
          <h2 className={"\x66ont-serif text-[clamp(3.2rem,13vw,12rem)] font-normal uppercase leading-[0.8] tracking-tight"}>
            <span className="block overflow-hidden">
              <span className="reveal-text block"><MovingWords text="Let’s talk" /></span>
            </span>
            <span className="block overflow-hidden">
              <span className="reveal-text block italic"><MovingWords text="meaning." /></span>
            </span>
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className={"\x66ont-serif text-3xl font-normal"}>Manya Jayabalan</p>
            <p className="mt-2 font-sans text-sm font-light uppercase tracking-[0.2em] text-charcoal">Brand Strategy · Consumer Psychology · Culture</p>
          </div>
          <ul className="lg:col-span-8">
            <li className={"\x62order-t \x62order-ink \x66irst:\x62order-t-2 \x6cast:\x62order-b-2"}>
              <a className={"group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors \x68over:\x62g-ink hover:text-paper sm:px-4 sm:py-7"} href="mailto:manyajay16@gmail.com">
                <span className={"grid min-w-0 gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] \x73m:\x69tems-center sm:gap-4"}>
                  <span className="font-sans text-xs font-light uppercase tracking-[0.25em]">Email</span>
                  <span className={"min-w-0 \x62reak-words font-sans text-xl font-normal tracking-tight sm:text-4xl"}>manyajay16@gmail.com</span>
                </span>
                <svg className="contact-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
              </a>
            </li>
            <li className={"\x62order-t \x62order-ink \x66irst:\x62order-t-2 \x6cast:\x62order-b-2"}>
              <a className={"group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors \x68over:\x62g-ink hover:text-paper sm:px-4 sm:py-7"} href="https://instagram.com/manyajay_" rel="noreferrer" target="_blank">
                <span className={"grid min-w-0 gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] \x73m:\x69tems-center sm:gap-4"}>
                  <span className="font-sans text-xs font-light uppercase tracking-[0.25em]">Instagram</span>
                  <span className={"min-w-0 \x62reak-words font-sans text-xl font-normal tracking-tight sm:text-4xl"}>@manyajay_</span>
                </span>
                <svg className="contact-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
              </a>
            </li>
            <li className={"\x62order-t \x62order-ink \x66irst:\x62order-t-2 \x6cast:\x62order-b-2"}>
              <a className={"group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors \x68over:\x62g-ink hover:text-paper sm:px-4 sm:py-7"} href="tel:8122774309">
                <span className={"grid min-w-0 gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] \x73m:\x69tems-center sm:gap-4"}>
                  <span className="font-sans text-xs font-light uppercase tracking-[0.25em]">Phone</span>
                  <span className={"min-w-0 \x62reak-words font-sans text-xl font-normal tracking-tight sm:text-4xl"}>81227 74309</span>
                </span>
                <svg className="contact-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
              </a>
            </li>
          </ul>
        </div>
        <footer className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-20 font-sans text-[10px] font-light uppercase tracking-[0.25em] sm:text-xs">
          <span>© 2026 Manya Jayabalan</span>
          <span>Brand imagery belongs to its respective owners.</span>
          <a className={"\x68over:\x75nderline"} href="#index">Back to index ↑</a>
        </footer>
      </div>
    </section>
  );
}

function ImportedAsideEditWithLovable() {
  return (
    <aside className="[will-change:transform,opacity]" id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable">
      <a aria-label="Edit with Lovable" href="https://lovable.dev/projects/14a22164-8761-439b-8281-3ceda9c60812?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a>
      <span id="lovable-badge-divider" aria-hidden="true" />
      <button id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />
        </svg>
      </button>
    </aside>
  );
}

function ImportedAsideEditWithLovable2() {
  return (
    <aside id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable"><a aria-label="Edit with Lovable" href="https://lovable.dev/projects/lovp_3hjzfb6rb28nsvp5cgjmks0wk4?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a><span id="lovable-badge-divider" aria-hidden="true" /><button id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">{"\n\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">{"\n\t\t\t"}<path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />{"\n\t\t"}</svg>{"\n\t"}</button></aside>
  );
}
