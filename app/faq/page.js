'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { t } from '@/lib/translations'
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  FileText,
  HelpCircle,
  MessageSquare,
  Search,
  Shield,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const BASE_CARD_CLASS =
  'overflow-hidden border-white/70 bg-white/90 shadow-[0_18px_60px_-28px_rgba(37,99,235,0.38)] backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/70'

export default function FAQPage() {
  const [openId, setOpenId] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: t('faqAllCategories'), icon: BookOpen },
    { id: 'account', label: t('faqAccount'), icon: User },
    { id: 'services', label: t('faqServices'), icon: FileText },
    { id: 'security', label: t('faqSecurity'), icon: Shield },
    { id: 'general', label: t('faqGeneral'), icon: HelpCircle },
  ]

  const faqs = [
    { id: 1, category: 'account', question: t('faqQ1'), answer: t('faqA1') },
    { id: 2, category: 'account', question: t('faqQ2'), answer: t('faqA2') },
    { id: 3, category: 'account', question: t('faqQ3'), answer: t('faqA3') },
    { id: 4, category: 'account', question: t('faqQ4'), answer: t('faqA4') },
    { id: 5, category: 'services', question: t('faqQ5'), answer: t('faqA5') },
    { id: 6, category: 'services', question: t('faqQ6'), answer: t('faqA6') },
    { id: 7, category: 'services', question: t('faqQ7'), answer: t('faqA7') },
    { id: 8, category: 'services', question: t('faqQ8'), answer: t('faqA8') },
    { id: 9, category: 'security', question: t('faqQ9'), answer: t('faqA9') },
    { id: 10, category: 'security', question: t('faqQ10'), answer: t('faqA10') },
    { id: 11, category: 'security', question: t('faqQ11'), answer: t('faqA11') },
    { id: 12, category: 'general', question: t('faqQ12'), answer: t('faqA12') },
    { id: 13, category: 'general', question: t('faqQ13'), answer: t('faqA13') },
    { id: 14, category: 'general', question: t('faqQ14'), answer: t('faqA14') },
    { id: 15, category: 'general', question: t('faqQ15'), answer: t('faqA15') },
  ]

  const filteredFAQs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'all' || faq.category === selectedCategory
      const matchesSearch =
        searchTerm === '' ||
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [faqs, searchTerm, selectedCategory])

  const selectedCategoryMeta =
    categories.find((category) => category.id === selectedCategory) ?? categories[0]

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.16),_transparent_38%),linear-gradient(180deg,_#f8fbff_0%,_#eff6ff_42%,_#ffffff_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(180deg,_#020617_0%,_#0f172a_45%,_#020617_100%)] dark:text-white">
      <section className="relative overflow-hidden border-b border-white/30 bg-[linear-gradient(135deg,_rgba(29,78,216,0.98),_rgba(49,46,129,0.95))] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(125,211,252,0.2),_transparent_26%)]" />
        <div className="absolute -left-16 top-20 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_340px] lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-blue-50 backdrop-blur">
                <HelpCircle className="h-4 w-4" />
                <span>{t('faq')}</span>
                <span className="font-semibold text-white">{faqs.length} items</span>
              </div>

              <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {t('faq')}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-blue-50/90 sm:text-lg">
                {t('faqDescription')}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact">
                  <Button className="bg-white text-blue-700 hover:bg-blue-50">
                    {t('contactUs')}
                  </Button>
                </Link>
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
                  <p className="text-sm uppercase tracking-[0.28em] text-blue-100/70">Help Center</p>
                  <p className="mt-2 text-2xl font-semibold">{filteredFAQs.length} matching answers</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {categories.slice(1, 5).map((category) => {
                    const Icon = category.icon
                    const total = faqs.filter((faq) => faq.category === category.id).length

                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`rounded-2xl border p-4 text-left transition duration-200 ${
                          selectedCategory === category.id
                            ? 'border-white/35 bg-white/15'
                            : 'border-white/10 bg-black/10 hover:border-white/25 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">{category.label}</p>
                              <p className="text-xs text-blue-100/70">{total} questions</p>
                            </div>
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
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className={BASE_CARD_CLASS}>
              <CardContent className="p-5">
                <div className="rounded-3xl bg-[linear-gradient(135deg,_rgba(37,99,235,0.08),_rgba(79,70,229,0.12))] p-5 dark:bg-[linear-gradient(135deg,_rgba(37,99,235,0.16),_rgba(79,70,229,0.14))]">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600 dark:text-blue-300">
                    Quick Search
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">
                    Find your answer faster
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Search the same FAQ content you already have, then narrow it by category.
                  </p>
                </div>

                <div className="mt-5">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <Input
                      type="text"
                      placeholder={t('faqSearchPlaceholder')}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="h-14 rounded-2xl border-slate-200 bg-white pl-12 pr-4 text-base shadow-sm focus-visible:ring-2 focus-visible:ring-[#3056D3]/20 dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                      Active
                    </p>
                    <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                      {selectedCategoryMeta.label}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {filteredFAQs.length} result{filteredFAQs.length === 1 ? '' : 's'} shown
                  </p>
                </div>

                <div className="mt-5 space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon
                    const isActive = selectedCategory === category.id
                    const count =
                      category.id === 'all'
                        ? faqs.length
                        : faqs.filter((faq) => faq.category === category.id).length

                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`group flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-blue-500/70 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                            : 'border-transparent bg-slate-50/80 text-slate-700 hover:border-slate-200 hover:bg-white hover:shadow-sm dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              isActive
                                ? 'bg-white/15 text-white'
                                : 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{category.label}</p>
                            <p
                              className={`text-xs ${
                                isActive ? 'text-blue-100/75' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {count} questions
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            isActive
                              ? 'bg-white/15 text-white'
                              : 'bg-white text-slate-600 dark:bg-slate-950 dark:text-slate-300'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="space-y-6">
            <Card className={BASE_CARD_CLASS}>
              <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600 dark:text-blue-300">
                    Showing
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {selectedCategoryMeta.label}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Browse modernized FAQ cards with the same answers and category structure you already use.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:w-auto">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">Results</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{filteredFAQs.length}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">Topics</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{categories.length - 1}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {filteredFAQs.length > 0 ? (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => {
                  const isOpen = openId === faq.id

                  return (
                    <Card
                      key={faq.id}
                      className={`${BASE_CARD_CLASS} transition-all duration-300 ${
                        isOpen
                          ? 'border-blue-200/80 shadow-[0_24px_70px_-34px_rgba(37,99,235,0.42)] dark:border-blue-900/60'
                          : 'hover:-translate-y-0.5 hover:shadow-[0_24px_70px_-40px_rgba(37,99,235,0.38)]'
                      }`}
                    >
                      <CardContent className="p-0">
                        <button
                          onClick={() => setOpenId(isOpen ? null : faq.id)}
                          className="group w-full px-6 py-5 text-left sm:px-7"
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${
                                isOpen
                                  ? 'bg-gradient-to-br from-[#3056D3] to-[#4F46E5] text-white shadow-lg shadow-blue-500/20'
                                  : 'bg-[#3056D3]/10 text-[#3056D3]'
                              }`}
                            >
                              <HelpCircle className="h-5 w-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="pr-2">
                                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">
                                    {String(index + 1).padStart(2, '0')}
                                  </p>
                                  <h3 className="mt-2 text-lg font-semibold leading-7 text-slate-950 transition-colors duration-300 group-hover:text-[#3056D3] dark:text-white dark:group-hover:text-blue-300 sm:text-xl">
                                    {faq.question}
                                  </h3>
                                </div>

                                <div
                                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                    isOpen
                                      ? 'border-blue-200 bg-blue-50 text-[#3056D3] dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-300'
                                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                                  }`}
                                >
                                  <ChevronDown
                                    className={`h-5 w-5 transition-transform duration-300 ${
                                      isOpen ? 'rotate-180' : 'rotate-0'
                                    }`}
                                  />
                                </div>
                              </div>

                              <div
                                className={`grid transition-all duration-300 ${
                                  isOpen ? 'grid-rows-[1fr] pt-5' : 'grid-rows-[0fr]'
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
                                    <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                                      {faq.answer}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card className={BASE_CARD_CLASS}>
                <CardContent className="p-12 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#3056D3]/10 text-[#3056D3]">
                    <HelpCircle className="h-10 w-10" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-slate-950 dark:text-white">
                    {t('faqNoResults')}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                    {t('faqNoResultsDesc')}
                  </p>
                </CardContent>
              </Card>
            )}

            <Card className={`${BASE_CARD_CLASS} bg-[linear-gradient(135deg,_rgba(255,255,255,0.96),_rgba(239,246,255,0.92))] dark:bg-[linear-gradient(135deg,_rgba(2,6,23,0.92),_rgba(15,23,42,0.84))]`}>
              <CardContent className="p-8 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3056D3] to-[#4F46E5] text-white shadow-lg shadow-blue-500/20">
                      <MessageSquare className="h-6 w-6" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                      {t('faqStillHaveQuestions')}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                      {t('faqStillHaveQuestionsDesc')}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link href="/contact">
                      <Button className="w-full bg-[#3056D3] text-white hover:bg-[#2547C4]">
                        {t('contactUs')}
                      </Button>
                    </Link>
                    <Link href="/privacy">
                      <Button variant="outline" className="w-full">
                        {t('privacyPolicy')}
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
