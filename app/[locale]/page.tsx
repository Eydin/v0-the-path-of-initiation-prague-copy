import { useTranslations } from "next-intl"
import { Marcellus } from "next/font/google"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CalendarWidgetSection } from "@/components/calendar-widget-section"
import { LookingForSection } from "@/components/looking-for-section"
import { WaysToBegin } from "@/components/ways-to-begin"
import { WelcomeStrip } from "@/components/welcome-strip"
import { FactsSection } from "@/components/facts-section"
import { PillarsSection } from "@/components/pillars-section"
import { TeaserSection } from "@/components/teaser-section"
import { CTASection } from "@/components/cta-section"
import { GuideSection } from "@/components/guide-section"
import { InitiateInvite } from "@/components/initiate-invite"
import { FAQSection } from "@/components/faq-section"
import { EndingSection } from "@/components/ending-section"
import { Footer } from "@/components/footer"
import { HallOfInitiates } from "@/components/hall-of-initiates"
import { QuoteBreaker } from "@/components/quote-breaker"
import { NewsletterSection } from "@/components/newsletter-section"
import "./home.css"

const marcellus = Marcellus({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-marcellus" })

// The calendar teaser lists the next events relative to today, so this page re-renders
// at least hourly instead of being frozen at build time.
export const revalidate = 3600

export default function Home() {
  const t = useTranslations("HomeQuotes")
  return (
    <>
      <div className={`alchemy-home ${marcellus.variable}`}>
        <Header home />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <LookingForSection />
          <WaysToBegin />
          <WelcomeStrip>
            <GuideSection />
          </WelcomeStrip>
          <TeaserSection />
          <InitiateInvite>
            <PillarsSection />
            <QuoteBreaker
              image="ancient-versus-eternal-sounion.jpg"
              tone="dark"
              keepSides
              quote={
                <>
                  &ldquo;{t("quote1.text")} <em className="text-primary">{t("quote1.emphasis")}</em>.&rdquo;
                </>
              }
              attribution={t("quote1.attribution")}
              caption={t("quote1.caption")}
              position="center 62%"
            />
            <EndingSection />
          </InitiateInvite>
          <CalendarWidgetSection />
          <FactsSection>
            <HallOfInitiates />
          </FactsSection>
          <FAQSection />
          <CTASection />
          <NewsletterSection />
        </main>
      </div>
      <div className="home-cream">
        <Footer />
      </div>
    </>
  )
}
