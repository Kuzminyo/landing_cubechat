import { Kicker } from './ui'
import { useI18n } from '../i18n'

// The monobank jar the project collects donations in. One link for every
// language: the jar page itself offers card, Apple Pay and Google Pay.
export const JAR_HREF = 'https://send.monobank.ua/jar/3n4HTELCb3'

export default function Support() {
  const { t } = useI18n()
  return (
    <section id="support" className="relative mx-auto max-w-6xl px-6 pb-24 md:pb-32">
      <div className="reveal relative overflow-hidden rounded-[2rem] liquid-glass px-8 py-12 md:px-14 md:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2edb8f]/15 blur-[90px]" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
          <div>
            <Kicker>{t.support.kicker}</Kicker>
            <h2 className="font-section text-white text-3xl md:text-5xl leading-[1.05] tracking-tight mt-5 whitespace-pre-line">
              {t.support.title}
            </h2>
            <p className="mt-5 max-w-lg text-white/55 text-sm md:text-base leading-relaxed">
              {t.support.subtitle}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {t.support.goals.map((g) => (
                <li
                  key={g}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#7fd9a6]/85"
                >
                  {g}
                </li>
              ))}
            </ul>

            <a
              href={JAR_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex whitespace-nowrap items-center gap-3 rounded-2xl bg-white px-7 py-4 text-[#06140d] font-semibold button-glow transition-all duration-300 hover:-translate-y-0.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black text-[15px] font-bold text-white">
                m
              </span>
              {t.support.cta}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
            </a>
            <p className="mt-3 font-mono text-[11px] text-white/35">{t.support.note}</p>
          </div>

          <a
            href={JAR_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.support.cta}
            className="group block rotate-[-2deg] rounded-[1.75rem] bg-white p-4 shadow-[0_30px_80px_-20px_rgba(46,219,143,0.45)] transition-transform duration-500 hover:rotate-0 hover:-translate-y-1"
          >
            <img
              src="/support/mono-jar.jpg"
              alt=""
              width={400}
              height={210}
              loading="lazy"
              className="w-full h-auto rounded-2xl"
            />
            <div className="mt-2 flex items-center justify-between px-2 pb-1 text-[#06140d]">
              <span className="text-sm font-semibold">{t.support.jarName}</span>
              <span className="font-mono text-[11px] text-[#06140d]/50">send.monobank.ua</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
