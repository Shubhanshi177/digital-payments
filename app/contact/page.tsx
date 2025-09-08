'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin } from 'lucide-react';

const locations = [
  {
    city: 'New York',
    address: '42 Park Ave New York',
    zipCode: 'NY 10016',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et, ornare sit amet ligula. Aliquam vitae bibendum lorem.'
  },
  {
    city: 'Chicago', 
    address: '43 Park Ave Chicago',
    zipCode: 'IL 10016',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et, ornare sit amet ligula. Aliquam vitae bibendum lorem.'
  },
  {
    city: 'San Francisco',
    address: '44 Park Ave San Francisco', 
    zipCode: 'CA 10016',
    description: 'Etiam magna arcu, ullamcorper ut pulvinar et, ornare sit amet ligula. Aliquam vitae bibendum lorem.'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Map Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Map placeholder - in a real app, you'd integrate with Google Maps or similar */}
          <div className="relative h-96 bg-slate-800 rounded-lg overflow-hidden mb-12">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900 opacity-90"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="h-12 w-12 mx-auto mb-4" />
                <p className="text-lg">Interactive Map</p>
                <p className="text-slate-400">Our global locations</p>
              </div>
            </div>
          </div>

          {/* Location Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {locations.map((location, index) => (
              <div key={index} className="bg-slate-800 rounded-lg p-6 card-hover">
                <h3 className="text-xl font-semibold text-white mb-3">{location.city}</h3>
                <p className="text-slate-300 mb-2">{location.description}</p>
                <p className="text-cyan-400 font-medium mb-1">{location.address}</p>
                <p className="text-slate-400">{location.zipCode}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-cyan-400 font-medium mb-2">Contact Us</p>
            <h2 className="text-4xl font-bold text-white mb-4">Let's Get In Touch</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-1 rounded-lg">
              <div className="bg-white rounded-lg p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-slate-900"
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-slate-900"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-slate-900"
                      required
                    />
                  </div>
                  <div className="text-right">
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8"
                    >
                      Send Message
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}