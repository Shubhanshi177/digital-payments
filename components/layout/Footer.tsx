import Link from 'next/link';
import { CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">PayTech Pro</span>
            </Link>
            <p className="text-slate-400 max-w-md">
              Modern digital payment solutions for businesses of all sizes. Secure, fast, and reliable payment processing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/blog" className="text-slate-400 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">API Reference</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Status</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-slate-400 text-center">
            © {new Date().getFullYear()} PayTech Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}