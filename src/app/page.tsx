import Link from "next/link";
import { Shield, CheckCircle, ArrowRight, Zap, Bot, BarChart3, Globe, Building2, ChevronRight, FileText, Users, Lock } from "lucide-react";
import { PLANS } from "@/lib/constants";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">BusinessVault <span className="text-indigo-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#solutions" className="hover:text-indigo-600 transition-colors">Solutions</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#security" className="hover:text-indigo-600 transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Sign In</Link>
            <Link href="/register" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors">
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-950 dark:to-indigo-950/20" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-full text-sm text-indigo-700 dark:text-indigo-400 font-medium mb-8">
            <Zap className="w-3.5 h-3.5" />
            India&apos;s #1 Business Document Intelligence Platform
            <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">NEW</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight mb-6">
            Your Business Documents,
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent block">
              Secured &amp; Intelligent
            </span>
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            BusinessVault AI is a secure document management, compliance tracking, and AI-powered intelligence platform for Indian businesses. GST, ROC, Tax filings, agreements — all in one vault.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/register" className="group flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/25 text-lg">
              Start Free — No Credit Card
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/dashboard" className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:shadow-md transition-all text-lg">
              View Live Demo
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            {["AES-256 Encrypted", "GDPR & SOC2 Ready", "99.9% Uptime SLA", "Made in India 🇮🇳"].map(trust => (
              <div key={trust} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {trust}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Everything your business needs</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">From document storage to AI-powered compliance tracking — one platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <FileText className="w-6 h-6 text-indigo-600" />, bg: "bg-indigo-50", title: "Smart Document Vault", desc: "Store GST, ROC, bank documents, agreements, licenses in organized folders. OCR-powered search, version history, duplicate detection." },
              { icon: <CheckCircle className="w-6 h-6 text-green-600" />, bg: "bg-green-50", title: "Compliance Center", desc: "Track GST returns, TDS, ROC filings, PF/ESIC, licenses. Never miss a deadline with smart reminders via WhatsApp, SMS, Email." },
              { icon: <Bot className="w-6 h-6 text-purple-600" />, bg: "bg-purple-50", title: "AI Business Assistant", desc: "Ask questions about your documents. When does my FSSAI expire? What is the security deposit? AI answers instantly from your documents." },
              { icon: <Lock className="w-6 h-6 text-blue-600" />, bg: "bg-blue-50", title: "Enterprise Security", desc: "AES-256 encryption, end-to-end security, audit trails, role-based access, IP restrictions. SOC2 and GDPR ready architecture." },
              { icon: <Users className="w-6 h-6 text-orange-600" />, bg: "bg-orange-50", title: "Team Collaboration", desc: "Invite CAs, lawyers, auditors with controlled access. Granular folder-level permissions, approval workflows, activity feed." },
              { icon: <BarChart3 className="w-6 h-6 text-teal-600" />, bg: "bg-teal-50", title: "Analytics & Reports", desc: "Compliance score dashboard, document usage analytics, user activity reports. Export as PDF, Excel, or CSV." },
            ].map(f => (
              <div key={f.title} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 rounded-xl ${f.bg} dark:bg-opacity-20 flex items-center justify-center mb-4`}>{f.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Built for every business</h2>
            <p className="text-xl text-gray-500">From individual professionals to large enterprises</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🏢", title: "Business Owners", items: ["GST & ROC Documents", "Vendor Agreements", "Employee Records", "Amazon/Flipkart Seller Docs"] },
              { icon: "📊", title: "CA & Accountants", items: ["Client Document Access", "Filing Reminders", "Audit Ready Reports", "Multi-company Management"] },
              { icon: "⚖️", title: "Lawyers", items: ["Contract Repository", "NDA Management", "Legal Notice Tracking", "Agreement Analytics"] },
              { icon: "👤", title: "Individuals", items: ["Aadhaar & PAN", "Insurance Policies", "Property Documents", "Education Certificates"] },
            ].map(sol => (
              <div key={sol.title} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{sol.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-3">{sol.title}</h3>
                <ul className="space-y-2">
                  {sol.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-gray-500">Start free, scale as you grow</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {PLANS.map((plan, i) => (
              <div key={plan.name} className={`relative rounded-2xl border p-5 ${i === 2 ? "border-indigo-400 bg-indigo-600 text-white shadow-xl shadow-indigo-500/25 scale-105" : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"}`}>
                {i === 2 && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
                <h3 className={`font-bold text-lg mb-1 ${i === 2 ? "text-white" : "text-gray-900 dark:text-white"}`}>{plan.name}</h3>
                <div className="mb-3">
                  {plan.price === null ? (
                    <span className={`text-2xl font-bold ${i === 2 ? "text-white" : "text-gray-900 dark:text-white"}`}>Custom</span>
                  ) : (
                    <><span className={`text-3xl font-bold ${i === 2 ? "text-white" : "text-gray-900 dark:text-white"}`}>{plan.price === 0 ? "Free" : `₹${plan.price}`}</span>
                    {plan.price > 0 && <span className={`text-sm ${i === 2 ? "text-indigo-200" : "text-gray-500"}`}>/mo</span>}</>
                  )}
                  <p className={`text-xs mt-0.5 ${i === 2 ? "text-indigo-200" : "text-gray-500"}`}>{plan.storage} storage</p>
                </div>
                <ul className="space-y-2 mb-5">
                  {plan.features.map(f => (
                    <li key={f} className={`flex items-start gap-1.5 text-xs ${i === 2 ? "text-indigo-100" : "text-gray-600 dark:text-gray-400"}`}>
                      <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${i === 2 ? "text-indigo-300" : "text-green-500"}`} />{f}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`block text-center py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors ${i === 2 ? "bg-white text-indigo-600 hover:bg-indigo-50" : "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-700"}`}>
                  {plan.price === 0 ? "Get Started" : plan.price === null ? "Contact Sales" : "Start Trial"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="py-20 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <Shield className="w-16 h-16 text-indigo-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Enterprise-grade security</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">Your documents are protected with the same security standards used by banks and Fortune 500 companies.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "🔐", title: "AES-256 Encryption", desc: "Military-grade encryption at rest and in transit" },
              { icon: "🛡️", title: "SOC2 Ready", desc: "Architecture designed for SOC2 compliance" },
              { icon: "🌍", title: "GDPR Ready", desc: "Data privacy and protection standards" },
              { icon: "📋", title: "Complete Audit Trail", desc: "Every action logged for compliance" },
            ].map(item => (
              <div key={item.title} className="bg-gray-800 rounded-xl p-5 text-left">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Start protecting your business documents today</h2>
          <p className="text-xl text-white/80 mb-8">Join thousands of Indian businesses that trust BusinessVault AI.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors text-lg">Start Free — 2 GB Storage</Link>
            <Link href="/dashboard" className="px-8 py-4 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors text-lg">View Demo</Link>
          </div>
          <p className="text-sm text-white/60 mt-6">No credit card required · Free forever plan · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">BusinessVault AI</span>
              </div>
              <p className="text-sm leading-relaxed mb-3">India&apos;s leading Business Document Management and AI Intelligence Platform.</p>
              <div className="flex items-center gap-1 text-xs"><Globe className="w-3.5 h-3.5" /> Made with ❤️ in India 🇮🇳</div>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Security", "API"] },
              { title: "Solutions", links: ["Businesses", "CA Firms", "Law Firms", "Startups"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold text-white mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => <li key={link}><a href="#" className="text-sm hover:text-indigo-400 transition-colors">{link}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; 2025 BusinessVault AI. All rights reserved.</p>
            <p>🔒 256-bit SSL Encrypted · SOC2 Ready</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
