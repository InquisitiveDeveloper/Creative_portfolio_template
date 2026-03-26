"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
          <Link href="/" className="text-xl font-black tracking-tight">Studio Noir</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/" className="text-gray-400 hover:text-gray-900 transition"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-5xl font-black tracking-tight">Get in Touch</h1>
        </div>
        <p className="text-gray-500 mb-16 text-lg">Have a project in mind? We&apos;d love to hear from you.</p>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Name</label>
              <input type="text" placeholder="Your name" className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 text-lg focus:outline-none focus:border-gray-900 transition placeholder:text-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Email</label>
              <input type="email" placeholder="your@email.com" className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 text-lg focus:outline-none focus:border-gray-900 transition placeholder:text-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Subject</label>
              <input type="text" placeholder="Project inquiry" className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 text-lg focus:outline-none focus:border-gray-900 transition placeholder:text-gray-300" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Message</label>
              <textarea rows={4} placeholder="Tell us about your project..." className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 text-lg focus:outline-none focus:border-gray-900 transition placeholder:text-gray-300 resize-none" />
            </div>
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition mt-4">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </div>

          <div className="space-y-8 pt-4">
            <div>
              <h3 className="font-bold text-lg mb-6">Contact Info</h3>
              <div className="space-y-4 text-gray-500">
                <a href="mailto:hello@studionoir.com" className="flex items-center gap-3 hover:text-gray-900 transition">
                  <Mail className="w-5 h-5" /> hello@studionoir.com
                </a>
                <a href="tel:+14155550100" className="flex items-center gap-3 hover:text-gray-900 transition">
                  <Phone className="w-5 h-5" /> +1 (415) 555-0100
                </a>
                <span className="flex items-center gap-3">
                  <MapPin className="w-5 h-5" /> 123 Creative Ave, San Francisco, CA
                </span>
              </div>
            </div>
            <div className="aspect-video bg-gray-100 rounded-2xl flex items-center justify-center text-gray-300 text-sm">
              Map Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
