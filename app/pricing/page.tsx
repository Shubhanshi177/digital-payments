'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Basic',
    price: '0',
    period: '/mo',
    description: 'Perfect for small businesses and startups',
    features: [
      'Initial Consultation',
      'No credit card required',
      'Upgrade anytime',
      'Basic support',
      'Up to 100 transactions/month'
    ],
    buttonText: 'Choose Plan',
    buttonClass: 'bg-slate-700 hover:bg-slate-600 text-white'
  },
  {
    name: 'Business',
    price: '49',
    period: '/mo',
    description: 'Ideal for growing businesses',
    features: [
      'Initial Consultation',
      'No credit card required',
      'Upgrade anytime',
      'Priority support',
      'Up to 10,000 transactions/month',
      'Advanced analytics',
      'API access'
    ],
    buttonText: 'Choose Plan',
    buttonClass: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '99',
    period: '/mo',
    description: 'For large organizations',
    features: [
      'Initial Consultation',
      'No credit card required',
      'Upgrade anytime',
      '24/7 dedicated support',
      'Unlimited transactions',
      'Advanced analytics',
      'Full API access',
      'Custom integrations',
      'White-label options'
    ],
    buttonText: 'Choose Plan',
    buttonClass: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white'
  }
];

const faqs = [
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  },
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  },
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  },
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  },
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  },
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.'
  }
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Pricing</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas
            convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-slate-800 rounded-lg p-8 ${
                  plan.popular ? 'ring-2 ring-green-500' : ''
                } card-hover`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                  <p className="text-slate-400">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-slate-300">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className={`w-full ${plan.buttonClass}`}>
                  {plan.buttonText}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-6 cursor-pointer"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                {openFaq === index && (
                  <p className="text-slate-400">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}