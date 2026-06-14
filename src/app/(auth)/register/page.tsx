"use client";
import { useState } from "react";
import Link from "next/link";
import { Shield, Building2, User, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const accountTypes = [
  { id: "business", icon: "🏢", title: "Business / Company", desc: "For Pvt Ltd, LLP, Partnership, Proprietorship" },
  { id: "ca", icon: "📊", title: "CA / Accountant", desc: "Manage multiple client documents" },
  { id: "lawyer", icon: "⚖️", title: "Lawyer / Legal", desc: "Contracts, agreements, legal documents" },
  { id: "individual", icon: "👤", title: "Individual", desc: "Personal documents, Aadhaar, PAN, Insurance" },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/20 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base font-bold text-gray-900 dark:text-white">BusinessVault</p>
              <p className="text-xs text-indigo-600 font-bold">AI</p>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create your account</h1>
          <p className="text-gray-500 mt-1 text-sm">Free forever · No credit card required</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                step > s ? "bg-green-500 text-white" : step === s ? "bg-indigo-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-400"
              }`}>
                {step > s ? <Check className="w-3.5 h-3.5" /> : s}
              </div>
              <span className="text-xs text-gray-500 hidden sm:block">
                {s === 1 ? "Account Type" : s === 2 ? "Your Details" : "Company Info"}
              </span>
              {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-8">
          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">What describes you best?</h2>
              <p className="text-sm text-gray-500 mb-5">We&apos;ll customize your experience based on your needs</p>
              <div className="grid grid-cols-2 gap-3">
                {accountTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setAccountType(type.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      accountType === type.id
                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-indigo-300"
                    }`}
                  >
                    <div className="text-2xl mb-2">{type.icon}</div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">{type.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{type.desc}</p>
                  </button>
                ))}
              </div>
              <Button className="w-full mt-6" onClick={() => accountType && setStep(2)} disabled={!accountType}>
                Continue <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Your Details</h2>
              <p className="text-sm text-gray-500 mb-5">Create your personal account</p>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">First Name</label>
                    <Input placeholder="Rahul" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Last Name</label>
                    <Input placeholder="Sharma" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Email Address</label>
                  <Input placeholder="rahul@company.com" type="email" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Mobile Number</label>
                  <div className="flex gap-2">
                    <Input value="+91" readOnly className="w-20 text-center" />
                    <Input placeholder="98765 43210" type="tel" className="flex-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Password</label>
                  <Input placeholder="Create a strong password" type="password" />
                  <p className="text-xs text-gray-400 mt-1">Min 8 characters with uppercase, number & special character</p>
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" id="terms" className="mt-0.5 rounded" />
                  <label htmlFor="terms" className="text-xs text-gray-500">
                    I agree to the <a href="#" className="text-indigo-600">Terms of Service</a> and <a href="#" className="text-indigo-600">Privacy Policy</a>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                <Button onClick={() => setStep(3)} className="flex-1">Continue <ChevronRight className="w-4 h-4" /></Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Company Details</h2>
              <p className="text-sm text-gray-500 mb-5">Set up your company workspace</p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Company Name</label>
                  <Input placeholder="TechCorp Pvt. Ltd." />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">GST Number</label>
                    <Input placeholder="27AAACT2727Q1Z2" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">PAN Number</label>
                    <Input placeholder="AAACT2727Q" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Business Type</label>
                  <select className="w-full h-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm text-gray-900 dark:text-gray-100">
                    <option>Private Limited Company</option>
                    <option>LLP</option>
                    <option>Partnership Firm</option>
                    <option>Proprietorship</option>
                    <option>One Person Company</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">State</label>
                  <select className="w-full h-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm text-gray-900 dark:text-gray-100">
                    <option>Maharashtra</option>
                    <option>Delhi</option>
                    <option>Karnataka</option>
                    <option>Tamil Nadu</option>
                    <option>Gujarat</option>
                    <option>Rajasthan</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full">
                    Create Account 🎉
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
