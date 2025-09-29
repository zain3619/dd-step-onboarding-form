"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      question: "How do I reset my password?",
      answer: "You can reset your password by clicking on the 'Forgot Password' link on the sign-in page. You will receive an email with instructions to reset your password."
    },
    {
      question: "How do I update my profile information?",
      answer: "You can update your profile information from the dashboard by clicking on your profile picture and selecting 'Edit Profile'. From there, you can update your personal information, contact details, and preferences."
    },
    {
      question: "How do I contact support?",
      answer: "You can contact support by emailing support@example.com or calling +1 (555) 123-4567. Our support team is available Monday through Friday, 9am to 5pm."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and bank transfers. For enterprise customers, we also offer invoicing options."
    },
    {
      question: "How do I cancel my subscription?",
      answer: "You can cancel your subscription by going to the 'Billing' section in your account settings. Click on 'Cancel Subscription' and follow the prompts. Your subscription will remain active until the end of the current billing period."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we take data security very seriously. All data is encrypted in transit and at rest. We use industry-standard security practices and regularly undergo security audits to ensure your data is protected."
    },
    {
      question: "Can I export my data?",
      answer: "Yes, you can export your data at any time. Go to 'Account Settings' and click on 'Export Data'. You will receive a download link for your data in a standard format that can be imported into other systems."
    },
  ]

  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <p className="mt-2 text-gray-600">Find answers to common questions about our service.</p>
      </div>

      <div className="bg-white rounded-lg border p-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  )
}