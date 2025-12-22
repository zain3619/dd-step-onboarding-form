'use client'

import { useState } from 'react'
import Link from 'next/link'
import { t } from '@/lib/translations'
import { FileText, Scale, AlertCircle, CheckCircle, Users, Shield, Globe, Mail, ArrowLeft, BookOpen, Gavel } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('acceptance')

  const sections = [
    { id: 'acceptance', label: t('termsAcceptance'), icon: CheckCircle },
    { id: 'services', label: t('termsServices'), icon: Globe },
    { id: 'eligibility', label: t('termsEligibility'), icon: Users },
    { id: 'userAccount', label: t('termsUserAccount'), icon: Shield },
    { id: 'conduct', label: t('termsUserConduct'), icon: AlertCircle },
    { id: 'intellectual', label: t('termsIntellectual'), icon: BookOpen },
    { id: 'liability', label: t('termsLiability'), icon: Scale },
    { id: 'termination', label: t('termsTermination'), icon: Gavel },
    { id: 'changes', label: t('termsChanges'), icon: FileText },
    { id: 'contact', label: t('termsContact'), icon: Mail },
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
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t('termsOfService')}
            </h1>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {t('termsDescription')}
            </p>
            <div className="mt-6 flex items-center justify-center space-x-2 text-blue-100">
              <p className="text-sm">{t('termsLastUpdated')}</p>
              <span className="text-white font-medium">{t('termsLastUpdatedDate')}</span>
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
                      {t('termsQuickNav')}
                    </h3>
                    <nav className="space-y-2">
                      {sections.map((section) => {
                        const Icon = section.icon
                        return (
                          <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center ${
                              activeSection === section.id
                                ? 'bg-[#3056D3] text-white shadow-md'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                          >
                            <Icon className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span>{section.label}</span>
                          </button>
                        )
                      })}
                    </nav>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <div className="space-y-8">
                {/* Acceptance Section */}
                <section id="acceptance" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <CheckCircle className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsAcceptance')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsAcceptanceText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsAcceptanceText2')}
                        </p>
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 my-6 rounded-r-lg">
                          <p className="text-gray-800 dark:text-gray-200 font-medium">
                            {t('termsAcceptanceHighlight')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Services Section */}
                <section id="services" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Globe className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsServices')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsServicesText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('termsServices1'),
                            t('termsServices2'),
                            t('termsServices3'),
                            t('termsServices4'),
                            t('termsServices5'),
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

                {/* Eligibility Section */}
                <section id="eligibility" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Users className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsEligibility')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsEligibilityText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('termsEligibility1'),
                            t('termsEligibility2'),
                            t('termsEligibility3'),
                            t('termsEligibility4'),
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

                {/* User Account Section */}
                <section id="userAccount" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Shield className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsUserAccount')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsUserAccountText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('termsUserAccount1'),
                            t('termsUserAccount2'),
                            t('termsUserAccount3'),
                            t('termsUserAccount4'),
                            t('termsUserAccount5'),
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

                {/* User Conduct Section */}
                <section id="conduct" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <AlertCircle className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsUserConduct')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsUserConductText1')}
                        </p>
                        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 my-6 rounded-r-lg">
                          <p className="text-gray-800 dark:text-gray-200 font-semibold mb-2">
                            {t('termsProhibited')}
                          </p>
                          <ul className="space-y-2">
                            {[
                              t('termsProhibited1'),
                              t('termsProhibited2'),
                              t('termsProhibited3'),
                              t('termsProhibited4'),
                              t('termsProhibited5'),
                            ].map((item, index) => (
                              <li key={index} className="flex items-start text-sm">
                                <span className="text-red-600 dark:text-red-400 mr-2">•</span>
                                <span className="text-gray-700 dark:text-gray-300">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Intellectual Property Section */}
                <section id="intellectual" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <BookOpen className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsIntellectual')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsIntellectualText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {t('termsIntellectualText2')}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Liability Section */}
                <section id="liability" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Scale className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsLiability')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsLiabilityText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsLiabilityText2')}
                        </p>
                        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 my-6 rounded-r-lg">
                          <p className="text-gray-800 dark:text-gray-200">
                            {t('termsLiabilityHighlight')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Termination Section */}
                <section id="termination" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <Gavel className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsTermination')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsTerminationText1')}
                        </p>
                        <ul className="space-y-3">
                          {[
                            t('termsTermination1'),
                            t('termsTermination2'),
                            t('termsTermination3'),
                            t('termsTermination4'),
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

                {/* Changes Section */}
                <section id="changes" className="scroll-mt-24">
                  <Card className="border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-center mb-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-4">
                          <FileText className="w-6 h-6 text-[#3056D3]" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {t('termsChanges')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                          {t('termsChangesText1')}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {t('termsChangesText2')}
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
                          {t('termsContact')}
                        </h2>
                      </div>
                      <div className="prose prose-lg max-w-none dark:prose-invert">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                          {t('termsContactText1')}
                        </p>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            {t('termsContactInfo')}
                          </h3>
                          <div className="space-y-3">
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('termsEmail')}:</strong> info@congalmario.com
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('termsPhone')}:</strong> +63 917 108 4956
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>{t('termsAddress')}:</strong> {t('officeAddress')}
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

