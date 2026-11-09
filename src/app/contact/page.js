'use client';
import Link from 'next/link';
import { Mail, Clock, ArrowLeft } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Contact IELTS Master Support</h1>
          <p className="text-slate-600 leading-relaxed">
            Have questions about your AI band score feedback, test questions, or account settings? Our dedicated support team is here to help you excel.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-4 p-5 bg-[#FAF6EE] rounded-2xl border border-[#EBE3D5]">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Support</p>
              <p className="font-semibold text-slate-900 text-lg">support@ielts-master.com</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-5 bg-[#FAF6EE] rounded-2xl border border-[#EBE3D5]">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Response Hours</p>
              <p className="font-semibold text-slate-900">Monday - Friday: 9:00 AM - 6:00 PM IST</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-sm">
          <Link href="/" className="text-amber-600 hover:text-amber-700 font-bold">Back to Home</Link>
          <div className="flex gap-4 font-medium text-slate-500">
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
