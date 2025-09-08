'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, CreditCard, Shield, Zap, Phone } from 'lucide-react';

const features = [
  'Lorem ipsum dolor sit amet consectetur adipiscing',
  'Lorem ipsum dolor sit amet consectetur adipiscing', 
  'Lorem ipsum dolor sit amet consectetur adipiscing'
];

const benefitCards = [
  {
    icon: CreditCard,
    title: 'Lorem Ipsum Dolor',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et.'
  },
  {
    icon: Shield,
    title: 'Lorem Ipsum Dolor',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et.'
  },
  {
    icon: Zap,
    title: 'Lorem Ipsum Dolor',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et.'
  },
  {
    icon: Phone,
    title: 'Lorem Ipsum Dolor',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et.'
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

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Signup form submitted:', formData);
    // Handle signup
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700">
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Signup For a Free Trial Today!
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud laboris nisi ut aliquip commodo consequat. Adipiscing elit.
              </p>

              {/* Feature List */}
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center text-white">
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Check className="h-4 w-4 text-blue-600" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Form */}
            <div className="lg:pl-8">
              <div className="bg-white rounded-lg p-8 shadow-xl">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Start Your Trial!</h2>
                  <p className="text-slate-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="text-slate-900"
                    required
                  />
                  <Input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="text-slate-900"
                    required
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="text-slate-900"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3"
                  >
                    Submit Application
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curved Divider */}
      <div className="relative">
        <svg
          className="absolute inset-x-0 bottom-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#0f172a"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Q&A Section */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have Questions? We Have Answers
            </h2>
            <p className="text-slate-400 max-w-3xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left - Isometric Illustration Placeholder */}
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-24 h-24 bg-white/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <CreditCard className="h-12 w-12" />
                  </div>
                  <p className="text-sm">Isometric Illustration</p>
                </div>
              </div>
            </div>

            {/* Right - Benefits Cards */}
            <div className="grid grid-cols-2 gap-4">
              {benefitCards.map((card, index) => (
                <div key={index} className="bg-slate-800 rounded-lg p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <card.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{card.title}</h3>
                  <p className="text-slate-400 text-sm">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-6 cursor-pointer card-hover"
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