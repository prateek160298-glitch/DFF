"use client";
import { useState } from "react";
import Link from "next/link";
import { Shield, Mail, Lock, Eye, EyeOff, Chrome, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"email" | "otp">("email");
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/20 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-base font-bold text-gray-900 dark:text-white leading-none">BusinessVault</p>
              <p className="text-xs text-indigo-600 font-bold">AI</p>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back</h1>
          <p className="text-gray-500 mt-1 text-sm">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-8">
          {/* Method Toggle */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-6">
            <button
              onClick={() => setLoginMethod("email")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-medium rounded-md transition-all ${loginMethod === "email" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500"}`}
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </button>
            <button
              onClick={() => { setLoginMethod("otp"); setOtpSent(false); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-medium rounded-md transition-all ${loginMethod === "otp" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500"}`}
            >
              <Smartphone className="w-3.5 h-3.5" /> Mobile OTP
            </button>
          </div>

          {loginMethod === "email" ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Email Address</label>
                <Input placeholder="rahul@company.com" icon={<Mail className="w-4 h-4" />} type="email" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                  <Link href="/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-700">Forgot password?</Link>
                </div>
                <div className="relative">
                  <Input
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    icon={<Lock className="w-4 h-4" />}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-gray-300" />
                <label htmlFor="remember" className="text-sm text-gray-600 dark:text-gray-400">Remember me for 30 days</label>
              </div>
              <Link href="/dashboard">
                <Button className="w-full" size="lg">Sign In</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="w-20">
                    <Input value="+91" readOnly className="text-center" />
                  </div>
                  <Input placeholder="98765 43210" type="tel" className="flex-1" />
                </div>
              </div>
              {!otpSent ? (
                <Button className="w-full" onClick={() => setOtpSent(true)}>Send OTP</Button>
              ) : (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Enter OTP</label>
                    <div className="flex gap-3 justify-between">
                      {[...Array(6)].map((_, i) => (
                        <input
                          key={i}
                          maxLength={1}
                          className="w-10 h-12 text-center text-lg font-bold border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">OTP sent to +91 98765 43210. <button className="text-indigo-600">Resend</button></p>
                  </div>
                  <Link href="/dashboard">
                    <Button className="w-full">Verify & Sign In</Button>
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white dark:bg-gray-900 px-3 text-xs text-gray-400">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Google", icon: "🔴" },
              { label: "Microsoft", icon: "🔵" },
            ].map(provider => (
              <button
                key={provider.label}
                className="flex items-center justify-center gap-2 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span>{provider.icon}</span>
                {provider.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-indigo-600 hover:text-indigo-700 font-semibold">Create free account</Link>
        </p>
      </div>
    </div>
  );
}
