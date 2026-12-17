import { useTranslations } from "next-intl"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion"

export function FAQSection() {
  const t = useTranslations("FAQ")
  return (
    <section id="faq" className="alchemy-wrap alchemy-section max-w-[924px]">
      <h2 className="alchemy-title lg:text-[52px]">{t("heading")}</h2>
      <Accordion type="single" collapsible className="mt-8 flex flex-col gap-3">
        {[1, 2, 3, 4, 0, 5, 6, 7].map((i) => (
          <AccordionItem key={i} value={`item-${i}`} className="rounded-[22px] border border-[#ead9bf] bg-white px-5 last:border-b sm:px-7">
            <AccordionTrigger className="cursor-pointer items-center py-[22px] font-serif text-[24px] leading-[1.2] font-semibold hover:text-primary hover:no-underline sm:text-[26px]">
              {t(`items.${i}.q`)}
            </AccordionTrigger>
            <AccordionContent className="pb-[22px] text-base leading-[1.65] text-muted-foreground">
              {t(`items.${i}.a`)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
