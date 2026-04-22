'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { t } from '@/lib/translations'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle,
  FileText,
  Gavel,
  Globe,
  Mail,
  Scale,
  Shield,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const SECTION_ACCENT_STYLES = {
  warning: {
    wrapper: 'border-amber-200/80 bg-amber-50/90 text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/30 dark:text-amber-100',
    icon: 'text-amber-600 dark:text-amber-300',
    dot: 'bg-amber-500 dark:bg-amber-300',
  },
  danger: {
    wrapper: 'border-rose-200/80 bg-rose-50/90 text-rose-950 dark:border-rose-900/80 dark:bg-rose-950/30 dark:text-rose-100',
    icon: 'text-rose-600 dark:text-rose-300',
    dot: 'bg-rose-500 dark:bg-rose-300',
  },
  info: {
    wrapper: 'border-sky-200/80 bg-sky-50/90 text-sky-950 dark:border-sky-900/80 dark:bg-sky-950/30 dark:text-sky-100',
    icon: 'text-sky-600 dark:text-sky-300',
    dot: 'bg-sky-500 dark:bg-sky-300',
  },
}

const BASE_CARD_CLASS =
  'overflow-hidden border-white/70 bg-white/90 shadow-[0_18px_60px_-28px_rgba(37,99,235,0.38)] backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/70'

const SCROLL_OFFSET = 96

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('acceptance')
  const autoScrollTimeoutRef = useRef(null)
  const isAutoScrollingRef = useRef(false)

  const sections = [
    {
      id: 'acceptance',
      label: t('termsAcceptance'),
      icon: CheckCircle,
      description: t('termsAcceptanceText1'),
      paragraphs: [t('termsAcceptanceText1'), t('termsAcceptanceText2')],
      highlight: {
        tone: 'warning',
        text: t('termsAcceptanceHighlight'),
      },
    },
    {
      id: 'services',
      label: t('termsServices'),
      icon: Globe,
      description: t('termsServicesText1'),
      paragraphs: [t('termsServicesText1')],
      list: [
        t('termsServices1'),
        t('termsServices2'),
        t('termsServices3'),
        t('termsServices4'),
        t('termsServices5'),
      ],
    },
    {
      id: 'eligibility',
      label: t('termsEligibility'),
      icon: Users,
      description: t('termsEligibilityText1'),
      paragraphs: [t('termsEligibilityText1')],
      list: [
        t('termsEligibility1'),
        t('termsEligibility2'),
        t('termsEligibility3'),
        t('termsEligibility4'),
      ],
    },
    {
      id: 'userAccount',
      label: t('termsUserAccount'),
      icon: Shield,
      description: t('termsUserAccountText1'),
      paragraphs: [t('termsUserAccountText1')],
      list: [
        t('termsUserAccount1'),
        t('termsUserAccount2'),
        t('termsUserAccount3'),
        t('termsUserAccount4'),
        t('termsUserAccount5'),
      ],
    },
    {
      id: 'conduct',
      label: t('termsUserConduct'),
      icon: AlertCircle,
      description: t('termsUserConductText1'),
      paragraphs: [t('termsUserConductText1')],
      highlight: {
        tone: 'danger',
        title: t('termsProhibited'),
        list: [
          t('termsProhibited1'),
          t('termsProhibited2'),
          t('termsProhibited3'),
          t('termsProhibited4'),
          t('termsProhibited5'),
        ],
      },
    },
    {
      id: 'intellectual',
      label: t('termsIntellectual'),
      icon: BookOpen,
      description: t('termsIntellectualText1'),
      paragraphs: [t('termsIntellectualText1'), t('termsIntellectualText2')],
    },
    {
      id: 'liability',
      label: t('termsLiability'),
      icon: Scale,
      description: t('termsLiabilityText1'),
      paragraphs: [t('termsLiabilityText1'), t('termsLiabilityText2')],
      highlight: {
        tone: 'info',
        text: t('termsLiabilityHighlight'),
      },
    },
    {
      id: 'termination',
      label: t('termsTermination'),
      icon: Gavel,
      description: t('termsTerminationText1'),
      paragraphs: [t('termsTerminationText1')],
      list: [
        t('termsTermination1'),
        t('termsTermination2'),
        t('termsTermination3'),
        t('termsTermination4'),
      ],
    },
    {
      id: 'changes',
      label: t('termsChanges'),
      icon: FileText,
      description: t('termsChangesText1'),
      paragraphs: [t('termsChangesText1'), t('termsChangesText2')],
    },
    {
      id: 'contact',
      label: t('termsContact'),
      icon: Mail,
      description: t('termsContactText1'),
      paragraphs: [t('termsContactText1')],
      contact: true,
    },
  ]

  useEffect(() => {
    const observedSections = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)

    if (!observedSections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!isAutoScrollingRef.current && visibleEntry?.target?.id) {
          window.requestAnimationFrame(() => {
            setActiveSection(visibleEntry.target.id)
          })
        }
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: [0.2, 0.45, 0.7],
      }
    )

    observedSections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [sections])

  useEffect(() => {
    return () => {
      if (autoScrollTimeoutRef.current) {
        window.clearTimeout(autoScrollTimeoutRef.current)
      }
    }
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)

    if (element) {
      isAutoScrollingRef.current = true

      if (autoScrollTimeoutRef.current) {
        window.clearTimeout(autoScrollTimeoutRef.current)
      }

      const top = element.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET

      window.scrollTo({
        top,
        behavior: 'smooth',
      })

      autoScrollTimeoutRef.current = window.setTimeout(() => {
        isAutoScrollingRef.current = false
      }, 700)
    }
  }

  const activeSectionIndex = Math.max(
    sections.findIndex((section) => section.id === activeSection),
    0
  )

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_38%),linear-gradient(180deg,_#f8fbff_0%,_#eff6ff_42%,_#ffffff_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(180deg,_#020617_0%,_#0f172a_45%,_#020617_100%)] dark:text-white">
      <section className="relative overflow-hidden border-b border-white/30 bg-[linear-gradient(135deg,_rgba(29,78,216,0.98),_rgba(49,46,129,0.95))] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(125,211,252,0.2),_transparent_26%)]" />
        <div className="absolute -left-16 top-20 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_340px] lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-blue-50 backdrop-blur">
                <Scale className="h-4 w-4" />
                <span>{t('termsLastUpdated')}</span>
                <span className="font-semibold text-white">{t('termsLastUpdatedDate')}</span>
              </div>

              <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {t('termsOfService')}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-blue-50/90 sm:text-lg">
                {t('termsDescription')}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={() => scrollToSection('acceptance')}
                  className="bg-white text-blue-700 hover:bg-blue-50"
                >
                  {t('termsQuickNav')}
                </Button>
                <Link href="/">
                  <Button
                    variant="outline"
                    className="w-full border-white/25 bg-white/5 text-white hover:bg-white/10 sm:w-auto"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {t('backToHome')}
                  </Button>
                </Link>
              </div>
            </div>

            <Card className="border-white/15 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="space-y-6 p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-blue-100/70">Overview</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {sections.length} sections
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {sections.slice(0, 3).map((section, index) => {
                    const Icon = section.icon

                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className="rounded-2xl border border-white/10 bg-black/10 p-4 text-left transition duration-200 hover:border-white/30 hover:bg-white/10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.24em] text-blue-100/60">
                              {String(index + 1).padStart(2, '0')}
                            </p>
                            <p className="mt-1 text-sm font-medium text-white">{section.label}</p>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Card className={BASE_CARD_CLASS}>
                <CardContent className="p-4 sm:p-5">
                  <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-slate-800">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600 dark:text-blue-300">
                        Navigate
                      </p>
                      <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                        {t('termsQuickNav')}
                      </h2>
                    </div>
                    <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-200">
                      {sections.length}
                    </div>
                  </div>

                  <div className="mb-5 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                        Current
                      </p>
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                        {String(activeSectionIndex + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
                      </p>
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ease-out"
                        style={{
                          width: `${((activeSectionIndex + 1) / sections.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <nav className="max-h-[70vh] space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(59,130,246,0.35)_transparent]">
                    {sections.map((section, index) => {
                      const Icon = section.icon
                      const isActive = activeSection === section.id

                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`group relative w-full overflow-hidden rounded-2xl border px-4 py-3 text-left transition-all duration-300 ease-out ${
                            isActive
                              ? 'border-blue-500/70 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                              : 'border-transparent bg-slate-50/80 text-slate-700 hover:border-slate-200 hover:bg-white hover:shadow-sm dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                          }`}
                          aria-current={isActive ? 'true' : undefined}
                        >
                          <span
                            className={`absolute inset-y-3 left-0 w-1 rounded-r-full transition-all duration-300 ${
                              isActive ? 'bg-white/80' : 'bg-transparent group-hover:bg-blue-200 dark:group-hover:bg-blue-500/40'
                            }`}
                          />
                          <div className="flex items-start gap-3">
                            <div
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                                isActive
                                  ? 'bg-white/15 text-white'
                                  : 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`text-[11px] font-semibold uppercase tracking-[0.28em] transition-colors duration-300 ${
                                  isActive ? 'text-blue-100/80' : 'text-slate-400 dark:text-slate-500'
                                }`}
                              >
                                {String(index + 1).padStart(2, '0')}
                              </p>
                              <p className="mt-1 text-sm font-semibold leading-6">{section.label}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </nav>
                </CardContent>
              </Card>
            </aside>

            <div className="space-y-6 sm:space-y-8">
              {sections.map((section, index) => {
                const Icon = section.icon
                const accent = section.highlight
                  ? SECTION_ACCENT_STYLES[section.highlight.tone]
                  : null

                return (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <Card
                      className={`${BASE_CARD_CLASS} ${
                        section.contact
                          ? 'bg-[linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(239,246,255,0.92))] dark:bg-[linear-gradient(135deg,_rgba(2,6,23,0.92),_rgba(15,23,42,0.84))]'
                          : ''
                      }`}
                    >
                      <CardContent className="p-6 sm:p-8 lg:p-10">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/20">
                              <Icon className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-600 dark:text-blue-300">
                                Section {String(index + 1).padStart(2, '0')}
                              </p>
                              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                                {section.label}
                              </h2>
                              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                                {section.description}
                              </p>
                            </div>
                          </div>

                          <div className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-200">
                            Terms
                          </div>
                        </div>

                        <div className="mt-8 space-y-5">
                          {section.paragraphs.map((paragraph, paragraphIndex) => (
                            <p
                              key={`${section.id}-paragraph-${paragraphIndex}`}
                              className="text-base leading-8 text-slate-700 dark:text-slate-300"
                            >
                              {paragraph}
                            </p>
                          ))}

                          {section.list && (
                            <div className="grid gap-3 pt-1">
                              {section.list.map((item, itemIndex) => (
                                <div
                                  key={`${section.id}-item-${itemIndex}`}
                                  className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                                >
                                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-300" />
                                  <span className="text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                                    {item}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}

                          {section.highlight && accent && (
                            <div className={`rounded-2xl border p-5 ${accent.wrapper}`}>
                              {section.highlight.title && (
                                <div className="mb-3 flex items-center gap-2">
                                  <AlertCircle className={`h-4 w-4 ${accent.icon}`} />
                                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                                    {section.highlight.title}
                                  </p>
                                </div>
                              )}

                              {section.highlight.text && (
                                <p className="text-sm font-medium leading-7 sm:text-base">
                                  {section.highlight.text}
                                </p>
                              )}

                              {section.highlight.list && (
                                <div className="space-y-3">
                                  {section.highlight.list.map((item, itemIndex) => (
                                    <div
                                      key={`${section.id}-highlight-${itemIndex}`}
                                      className="flex items-start gap-3"
                                    >
                                      <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${accent.dot}`} />
                                      <span className="text-sm leading-7 sm:text-base">{item}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {section.contact && (
                            <div className="grid gap-5 pt-2 lg:grid-cols-[minmax(0,1fr)_220px]">
                              <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
                                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                                  {t('termsContactInfo')}
                                </h3>
                                <div className="mt-5 space-y-4">
                                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/70">
                                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                                      {t('termsEmail')}
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
                                      info@congalmario.com
                                    </p>
                                  </div>
                                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/70">
                                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                                      {t('termsPhone')}
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
                                      +63 917 108 4956
                                    </p>
                                  </div>
                                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/70">
                                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                                      {t('termsAddress')}
                                    </p>
                                    <p className="mt-1 text-sm font-medium leading-7 text-slate-700 dark:text-slate-200 sm:text-base">
                                      {t('officeAddress')}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-100/75">
                                    Support
                                  </p>
                                  <p className="mt-3 text-xl font-semibold leading-8">
                                    {t('contactUs')}
                                  </p>
                                  <p className="mt-3 text-sm leading-7 text-blue-50/85">
                                    Reach out if you need clarification about these terms or your account responsibilities.
                                  </p>
                                </div>

                                <Link href="/contact" className="mt-6">
                                  <Button className="w-full bg-white text-blue-700 hover:bg-blue-50">
                                    {t('contactUs')}
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </section>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
