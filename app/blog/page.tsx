'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const blogPosts = [
  {
    id: 1,
    title: 'Indoor Plants',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  },
  {
    id: 2,
    title: 'Modern Ceramicware',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/6187380/pexels-photo-6187380.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  },
  {
    id: 3,
    title: 'Home Offices',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  },
  {
    id: 4,
    title: 'Bring Your Space to Life',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/4207891/pexels-photo-4207891.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  },
  {
    id: 5,
    title: 'Minimal Workspaces',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  },
  {
    id: 6,
    title: 'Beautiful Design Trends',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer quis leo eu massa molestudaa convallis. Integer placerat consequat libero, quis sagittis leo.',
    image: 'https://images.pexels.com/photos/4050348/pexels-photo-4050348.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
  }
];

export default function BlogPage() {
  const [email, setEmail] = useState('');
  const [lastName, setLastName] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', { email, lastName });
    // Handle newsletter signup
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Blog</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et finibus orci. Maecenas
            convallis nibh et massa consequat pellentesque. Vivamus sed condimentum enim.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg overflow-hidden shadow-lg card-hover">
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-slate-900 mb-3">{post.title}</h2>
                  <p className="text-slate-600 text-sm leading-relaxed">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              ← Older Entries
            </Button>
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
            fill="rgb(6 182 212)"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-cyan-500 to-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Get Instant Access to Financial News & Advice
              </h2>
              <p className="text-blue-100">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              </p>
            </div>
            <div>
              <div className="bg-white rounded-lg p-6">
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="text-slate-900"
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="text-slate-900"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  >
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}