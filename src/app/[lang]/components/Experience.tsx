'use client'

import { MetaRow } from '@/components/ui/MetaRow'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionShell } from '@/components/ui/SectionShell'
import { EASE, VIEWPORT, VIEWPORT_TIGHT } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { FC } from 'react'
import { ExperienceProps } from '../props'

export const Experience: FC<ExperienceProps> = ({ dictionary, entries }) => {
  return (
    <SectionShell id="experience" labelledBy="experience-heading" backdrop="gallery-soft">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <SectionHeader
          id="experience-heading"
          eyebrow={dictionary.eyebrow}
          heading={dictionary.heading}
          count={dictionary.count}
          description={dictionary.desc}
        />
      </motion.div>

      <div
        aria-hidden
        className="text-concrete-500 mt-14 hidden border-t border-white/10 py-3 font-mono text-[10px] tracking-[0.16em] uppercase lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-x-7"
      >
        <span className="col-span-1">{dictionary.labels.plate}</span>
        <span className="col-span-3">{dictionary.labels.period}</span>
        <span className="col-span-3">{dictionary.labels.organisation}</span>
        <span className="col-span-5">{dictionary.labels.work}</span>
      </div>

      <ol className="flex flex-col">
        {entries.map((entry, index) => (
          <motion.li
            key={entry.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_TIGHT}
            transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
            className="grid grid-cols-1 gap-x-0 gap-y-6 border-t border-white/8 py-9 lg:grid-cols-12 lg:gap-x-7 lg:py-12"
          >
            <div className="flex items-center gap-2 lg:col-span-1 lg:flex-col lg:items-start lg:gap-3">
              <span
                aria-hidden
                className={cn(
                  'inline-block size-1.5 rotate-45',
                  entry.current ? 'bg-amber' : 'border-concrete-500 border'
                )}
              />
              <span className="text-steel font-mono text-[10px] tracking-[0.16em] whitespace-nowrap">
                {`E—${String(index + 1).padStart(2, '0')}`}
              </span>
            </div>

            <div className="lg:col-span-3">
              <span
                dir="auto"
                className="text-paper block font-mono text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.1] tracking-[-0.015em]"
              >
                {entry.period}
              </span>
              {entry.current && (
                <span className="text-amber mt-2 block font-mono text-[9px] tracking-[0.18em] uppercase">
                  {dictionary.labels.current}
                </span>
              )}
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[1.4rem] leading-tight font-medium tracking-[-0.025em] md:text-[1.6rem]">
                {entry.company}
              </h3>
              <p className="text-concrete-400 mt-2 text-[13px] leading-relaxed">{entry.role}</p>
              <p className="text-concrete-500 mt-3 font-mono text-[10px] tracking-[0.14em] uppercase">
                {entry.scope}
              </p>
            </div>

            <ul className="flex flex-col gap-5 lg:col-span-5">
              {entry.projects.map((project) => (
                <li key={project.title}>
                  <p className="text-paper text-[14px] leading-snug">{project.title}</p>
                  <p className="text-concrete-400 mt-1.5 text-[13px] leading-relaxed">
                    {project.note}
                  </p>

                  <div className="text-concrete-500 mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-mono text-[10px]">
                    <span>{project.stack.join(' · ')}</span>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-concrete-400 hover:text-paper inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-[9px] transition-colors hover:border-white/25 hover:bg-white/[0.04]"
                      >
                        <span dir="ltr" className="tracking-[0.02em]">
                          {project.link.replace(/^https?:\/\//, '')}
                        </span>
                        <ArrowUpRight className="h-2.5 w-2.5 rtl:-scale-x-100" />
                      </a>
                    ) : (
                      <span
                        className={cn(
                          'rounded-full border border-white/8 px-2 py-0.5 text-[9px] tracking-[0.14em] uppercase',
                          project.status === 'cancelled' ? 'text-concrete-400' : 'text-concrete-500'
                        )}
                      >
                        {project.status === 'cancelled'
                          ? dictionary.labels.cancelled
                          : dictionary.labels.underNda}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>

      <MetaRow left={dictionary.note} right={`E–01 → E–${String(entries.length).padStart(2, '0')}`} />
    </SectionShell>
  )
}
