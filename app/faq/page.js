'use client'

import { useState } from 'react'
import Link from 'next/link'
import { t } from '@/lib/translations'
import { HelpCircle, ChevronDown, ChevronUp, Search, ArrowLeft, MessageSquare, BookOpen, User, Shield, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)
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
    // Account FAQs
    { 
      id: 1, 
      category: 'account',
      question: t('faqQ1'), 
      answer: t('faqA1') 
    },
    { 
      id: 2, 
      category: 'account',
      question: t('faqQ2'), 
      answer: t('faqA2') 
    },
    { 
      id: 3, 
      category: 'account',
      question: t('faqQ3'), 
      answer: t('faqA3') 
    },
    { 
      id: 4, 
      category: 'account',
      question: t('faqQ4'), 
      answer: t('faqA4') 
    },
    // Services FAQs
    { 
      id: 5, 
      category: 'services',
      question: t('faqQ5'), 
      answer: t('faqA5') 
    },
    { 
      id: 6, 
      category: 'services',
      question: t('faqQ6'), 
      answer: t('faqA6') 
    },
    { 
      id: 7, 
      category: 'services',
      question: t('faqQ7'), 
      answer: t('faqA7') 
    },
    { 
      id: 8, 
      category: 'services',
      question: t('faqQ8'), 
      answer: t('faqA8') 
    },
    // Security FAQs
    { 
      id: 9, 
      category: 'security',
      question: t('faqQ9'), 
      answer: t('faqA9') 
    },
    { 
      id: 10, 
      category: 'security',
      question: t('faqQ10'), 
      answer: t('faqA10') 
    },
    { 
      id: 11, 
      category: 'security',
      question: t('faqQ11'), 
      answer: t('faqA11') 
    },
    // General FAQs
    { 
      id: 12, 
      category: 'general',
      question: t('faqQ12'), 
      answer: t('faqA12') 
    },
    { 
      id: 13, 
      category: 'general',
      question: t('faqQ13'), 
      answer: t('faqA13') 
    },
    { 
      id: 14, 
      category: 'general',
      question: t('faqQ14'), 
      answer: t('faqA14') 
    },
    { 
      id: 15, 
      category: 'general',
      question: t('faqQ15'), 
      answer: t('faqA15') 
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    const matchesSearch = searchTerm === '' || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#3056D3] to-[#4F46E5] py-16">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t('faq')}
            </h1>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {t('faqDescription')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={t('faqSearchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-6 text-lg border-2 border-gray-300 dark:border-gray-600 focus:border-[#3056D3] rounded-xl transition-all duration-300 focus:ring-2 focus:ring-[#3056D3]/20"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out transform hover:scale-105 ${
                      selectedCategory === category.id
                        ? 'bg-[#3056D3] text-white shadow-md scale-105'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {category.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, index) => {
                const isOpen = openIndex === index
                return (
                  <Card 
                    key={faq.id} 
                    className="border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <CardContent className="p-0">
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full text-left p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 rounded-lg group"
                      >
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`flex-shrink-0 w-10 h-10 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mt-1 transition-all duration-300 ${isOpen ? 'bg-[#3056D3] scale-110' : ''}`}>
                            <HelpCircle className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-white' : 'text-[#3056D3]'}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 transition-colors duration-300 group-hover:text-[#3056D3] dark:group-hover:text-blue-400">
                              {faq.question}
                            </h3>
                          </div>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          <div className={`transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                            <ChevronDown className="w-5 h-5 text-gray-500 transition-colors duration-300 group-hover:text-[#3056D3]" />
                          </div>
                        </div>
                      </button>
                      <div 
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className={`px-6 pb-6 pt-0 transition-all duration-500 ${
                          isOpen ? 'translate-y-0' : '-translate-y-4'
                        }`}>
                          <div className={`pl-14 border-l-2 border-[#3056D3] transition-all duration-500 ${
                            isOpen ? 'opacity-100' : 'opacity-0'
                          }`}>
                            <p className={`text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line transition-all duration-500 delay-100 ${
                              isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
                            }`}>
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            ) : (
              <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                <CardContent className="p-12 text-center">
                  <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {t('faqNoResults')}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('faqNoResultsDesc')}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Still Have Questions Section */}
          <Card className="mt-12 border border-gray-200 dark:border-gray-700 shadow-lg bg-gradient-to-br from-[#3056D3]/5 to-[#4F46E5]/5">
            <CardContent className="p-8 text-center">
              <MessageSquare className="w-12 h-12 text-[#3056D3] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {t('faqStillHaveQuestions')}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                {t('faqStillHaveQuestionsDesc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button className="bg-[#3056D3] hover:bg-[#2547C4] text-white">
                    {t('contactUs')}
                  </Button>
                </Link>
                <Link href="/privacy">
                  <Button variant="outline">
                    {t('privacyPolicy')}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Back to Home Button */}
          <div className="mt-8">
            <Link href="/">
              <Button variant="outline" className="w-full sm:w-auto">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('backToHome')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

