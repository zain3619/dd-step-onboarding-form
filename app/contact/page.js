'use client'

import { useState } from 'react'
import Image from 'next/image'
import {t} from "@/lib/translations"
import { Phone, Mail, MapPin, Send, CheckCircle, User, MessageSquare } from 'lucide-react'

export default function ContactPage() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success')
      setIsSubmitting(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#3056D3] to-[#4F46E5] py-16">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {t('contactUs') || 'Contact Us'}
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t('contactDescription') || 'We\'re here to listen and help. Reach out to Congressman Cheeno Almario\'s office with your questions or concerns.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            
            {/* Left Side - Image and Contact Info */}
            <div className="space-y-6">
              {/* Congressman Image */}
               <div className="relative">
                <div className="relative overflow-hidden py-1.5 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <Image
                    src="/images/cheeno-almario.png"
                    alt="Congressman Cheeno Almario"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      {t('congressmanName') || 'Congressman Cheeno Almario'}
                    </h3>
                    <p className="text-blue-200">
                      {t('congressmanTitle') || 'Representative, 2nd District of Cavite'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white  dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Phone className="w-5 h-5 mr-2 text-[#3056D3]" />
                  {t('contactInformation') || 'Contact Information'}
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#3056D3]/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#3056D3]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {t('phone') || 'Phone'}
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        +63 917 108 4956
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#3056D3]/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#3056D3]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {t('email') || 'Email'}
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        info@congalmario.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#3056D3]/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#3056D3]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {t('office') || 'Office'}
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {t('officeAddress') || '2nd District of Cavite, Philippines'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="mt-6 lg:mt-0">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#3056D3]/10 rounded-lg flex items-center justify-center mr-3">
                    <User className="w-5 h-5 text-[#3056D3]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {t('sendMessage') || 'Send us a Message'}
                  </h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('fullName') || 'Full Name'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-[#3056D3] focus:border-transparent dark:bg-gray-700 dark:text-white transition-all ${
                        errors.name ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      placeholder={t('enterFullName') || 'Enter your full name'}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('emailAddress') || 'Email Address'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-[#3056D3] focus:border-transparent dark:bg-gray-700 dark:text-white transition-all ${
                        errors.email ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      placeholder={t('enterEmail') || 'Enter your email'}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('phoneNumber') || 'Phone Number'}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#3056D3] focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                      placeholder={t('enterPhone') || 'Enter your phone number'}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('subject') || 'Subject'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-[#3056D3] focus:border-transparent dark:bg-gray-700 dark:text-white transition-all ${
                        errors.subject ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                      }`}
                      placeholder={t('enterSubject') || 'Enter message subject'}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('message') || 'Message'} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-[#3056D3] focus:border-transparent dark:bg-gray-700 dark:text-white transition-all resize-none ${
                      errors.message ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder={t('enterMessage') || 'Enter your message here...'}
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#3056D3] to-[#4F46E5] text-white py-3.5 px-6 rounded-lg font-medium hover:from-[#2547C4] hover:to-[#4338CA] focus:ring-4 focus:ring-[#3056D3]/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>{t('sending') || 'Sending...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t('sendMessage') || 'Send Message'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 animate-fade-in">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <p className="text-green-800 dark:text-green-200 font-medium">
                        {t('messageSent') || 'Thank you! Your message has been sent successfully.'}
                      </p>
                    </div>
                    <p className="text-green-700 dark:text-green-300 text-sm text-center mt-1">
                      We'll get back to you soon.
                    </p>
                  </div>
                )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}