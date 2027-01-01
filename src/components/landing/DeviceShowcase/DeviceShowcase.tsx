import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { FadeContent } from "@/components/animations/FadeContent";

import welcomeImg from "@/assets/screenshots/01_welcome_onboarding.png";
import academyImg from "@/assets/screenshots/02_cyber_academy_course_list.png";
import simulationImg from "@/assets/screenshots/03_simulation_lab_scenarios.png";
import notificationsImg from "@/assets/screenshots/06_notifications_activity_feed.png";

const REAL_SCREENS = [
  {
    id: "welcome",
    label: "Welcome",
    caption: "Clean onboarding into learning, investigations, and defense.",
    src: welcomeImg,
    alt: "ForenShield Android app welcome and onboarding screen",
  },
  {
    id: "academy",
    label: "Cyber Academy",
    caption: "MITRE-aligned courses with Beginner and Intermediate filters.",
    src: academyImg,
    alt: "ForenShield Android app Cyber Academy course list screen",
  },
  {
    id: "simulation",
    label: "Simulation Lab",
    caption: "Hands-on phishing, QR scam, OTP fraud, and fake shopping scenarios.",
    src: simulationImg,
    alt: "ForenShield Android app Simulation Lab scenarios screen",
  },
  {
    id: "notifications",
    label: "Activity & Alerts",
    caption: "Real-time notifications for cases, courses, badges, and threats.",
    src: notificationsImg,
    alt: "ForenShield Android app notifications and activity feed screen",
  },
];

export function DeviceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = REAL_SCREENS[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? REAL_SCREENS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === REAL_SCREENS.length - 1 ? 0 : i + 1));

  return (
    <section className="relative px-4 sm:px-8 py-16 sm:py-24 scroll-mt-24 overflow-x-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center mb-10 sm:mb-14">
          <Reveal>
            <h2 className="font-display font-bold tracking-tight text-foreground text-3xl sm:text-4xl">
              See the App in Action
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              Real screenshots from the ForenShield Android app. Tap a tab to explore.
            </p>
          </Reveal>
        </div>

        {/* Screen selector pills (mobile-friendly horizontal scroll / wrap) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {REAL_SCREENS.map((screen, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>

        <FadeContent delay={0.1} amount={0.2}>
          <div className="relative mx-auto flex flex-col items-center">
            <div className="flex items-center justify-center gap-3 sm:gap-8 w-full">
              {/* Previous button */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous screenshot"
                className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:border-primary/50 hover:bg-muted active:scale-95 transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Phone frame with real Android screenshot */}
              <div className="relative w-[260px] h-[540px] sm:w-[320px] sm:h-[660px] rounded-[38px] sm:rounded-[44px] border-[10px] sm:border-[12px] border-black bg-white shadow-[0_30px_80px_-20px_oklch(0.55_0.22_260/0.4)] overflow-hidden shrink-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] sm:w-[120px] h-6 sm:h-7 bg-black rounded-b-2xl z-20" />
                <img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top select-none"
                />
              </div>

              {/* Next button */}
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:border-primary/50 hover:bg-muted active:scale-95 transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <p className="mt-6 text-center text-sm font-medium text-foreground">
              {current.label}
              <span className="text-muted-foreground font-normal"> — {current.caption}</span>
            </p>

            {/* Indicator dots */}
            <div className="mt-4 flex items-center gap-2">
              {REAL_SCREENS.map((screen, i) => (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show ${screen.label} screenshot`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
