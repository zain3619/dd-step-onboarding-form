'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { t } from '@/lib/translations'
import { Shield, Lock, Eye, FileText, Users, Database, Globe, Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState('overview')

  const sections = [
    { id: 'overview', label: t('privacyOverview') },
    { id: 'collection', label: t('privacyDataCollection') },
    { id: 'usage', label: t('privacyDataUsage') },
    { id: 'protection', label: t('privacyDataProtection') },
    { id: 'rights', label: t('privacyYourRights') },
    { id: 'cookies', label: t('privacyCookies') },
    { id: 'changes', label: t('privacyPolicyChanges') },
    { id: 'contact', label: t('privacyContactUs') },
  ]

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#3056D3] to-[#4F46E5] py-16">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t('privacyPolicy')}
            </h1>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {t('privacyPolicyDescription')}
            </p>
            <div className="mt-6 flex items-center justify-center space-x-2 text-blue-100">
              <p className="text-sm">{t('privacyLastUpdated')}</p>
              <span className="text-white font-medium">{t('privacyLastUpdatedDate')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-[#3056D3]" />
                      {t('privacyQuickNav')}
                    </h3>
                    <nav className="space-y-2">
                      {sections.map((section) => (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                            activeSection === section.id
                              ? 'bg-[#3056D3] text-white shadow-md'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                        >
                          {section.label}
                        </button>
                      ))}
                    </nav>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <div className="space-y-8">
                {/* Overview Section */}
                <section id="overview" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Eye className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyOverview')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyOverviewText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyOverviewText2')}
                        </p>
                        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-[#3056D3] p-4 my-6 rounded-r-lg">
                          <p className="text-gray-800 dark:text-gray-200 font-medium">
                            {t('privacyOverviewHighlight')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Data Collection Section */}
                <section id="collection" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Database className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyDataCollection')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyDataCollectionText1')}
                        </p>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-3">
                          {t('privacyPersonalInfo')}
                        </h3>
                        <ul className="space-y-3 mb-6">
                          {[
                            t('privacyPersonalInfo1'),
                            t('privacyPersonalInfo2'),
                            t('privacyPersonalInfo3'),
                            t('privacyPersonalInfo4'),
                            t('privacyPersonalInfo5'),
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#3056D3] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-3">
                          {t('privacyUsageInfo')}
                        </h3>
                        <ul className="space-y-3">
                          {[
                            t('privacyUsageInfo1'),
                            t('privacyUsageInfo2'),
                            t('privacyUsageInfo3'),
                            t('privacyUsageInfo4'),
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#3056D3] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Data Usage Section */}
                <section id="usage" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Users className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyDataUsage')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyDataUsageText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('privacyDataUsage1'),
                            t('privacyDataUsage2'),
                            t('privacyDataUsage3'),
                            t('privacyDataUsage4'),
                            t('privacyDataUsage5'),
                            t('privacyDataUsage6'),
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#3056D3] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Data Protection Section */}
                <section id="protection" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Lock className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyDataProtection')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyDataProtectionText1')}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {t('privacySecurity1')}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {t('privacySecurity1Desc')}
                            </p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {t('privacySecurity2')}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {t('privacySecurity2Desc')}
                            </p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {t('privacySecurity3')}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {t('privacySecurity3Desc')}
                            </p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {t('privacySecurity4')}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {t('privacySecurity4Desc')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Your Rights Section */}
                <section id="rights" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Users className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyYourRights')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyYourRightsText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('privacyYourRights1'),
                            t('privacyYourRights2'),
                            t('privacyYourRights3'),
                            t('privacyYourRights4'),
                            t('privacyYourRights5'),
                            t('privacyYourRights6'),
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#3056D3] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Cookies Section */}
                <section id="cookies" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Globe className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyCookies')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyCookiesText1')}
                        </p>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-3">
                          {t('privacyCookieTypes')}
                        </h3>
                        <ul className="space-y-3">
                          {[
                            t('privacyCookieTypes1'),
                            t('privacyCookieTypes2'),
                            t('privacyCookieTypes3'),
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#3056D3] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Policy Changes Section */}
                <section id="changes" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <FileText className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyPolicyChanges')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('privacyPolicyChangesText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {t('privacyPolicyChangesText2')}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Contact Section */}
                <section id="contact" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg bg-gradient-to-br from-[#3056D3]/5 to-[#4F46E5]/5">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Mail className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('privacyContactUs')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                          {t('privacyContactUsText1')}
                        </p>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            {t('privacyContactInfo')}
                          </h3>
                          <div className="space-y-3">
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('privacyEmail')}:</strong> info@congalmario.com
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('privacyPhone')}:</strong> +63 917 108 4956
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('privacyAddress')}:</strong> {t('officeAddress')}
                            </p>
                          </div>
                          <div className="mt-6">
                            <Link href="/contact">
                              <Button className="bg-[#3056D3] hover:bg-[#2547C4] text-white">
                                {t('contactUs')}
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              </div>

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
          </div>
        </div>
      </section>
    </div>
  )
}

