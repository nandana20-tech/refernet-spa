import React from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useReferNet } from '@/contexts/ReferNetContext';
import { ArrowRight, Users, CheckCircle, Zap } from 'lucide-react';

/**
 * Landing Page - Home
 * Hero section with value proposition, traction dashboard, and dual onboarding CTAs
 * Design: Asymmetric layout with hero on left, stats on right
 */

export default function Landing() {
  const { setUserType } = useReferNet();
  const [, setLocation] = useLocation();

  const handleStudentClick = () => {
    setUserType('student');
    setLocation('/profile');
  };

  const handleAlumniClick = () => {
    setUserType('alumni');
    setLocation('/profile');
  };

  // Mock traction data - computed from state but seeded with demo numbers
  const trackedStats = {
    alumniRegistered: 20,
    requestsSent: 23,
    referralsAccepted: 8,
    successRate: 65,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="font-bold text-lg text-gray-900">ReferNet</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition">
              How it works
            </a>
            <a href="#impact" className="text-gray-600 hover:text-gray-900 transition">
              Impact
            </a>
            <button
              onClick={() => setLocation('/student-tracker')}
              className="text-gray-600 hover:text-gray-900 transition"
            >
              Student Tracker
            </button>
            <button
              onClick={() => setLocation('/alumni-tracker')}
              className="text-gray-600 hover:text-gray-900 transition"
            >
              Alumni Tracker
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section - Asymmetric Layout */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Your alumni network, now in your pocket.
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Referred candidates are <strong>5x more likely to get hired</strong>, but most students don't know a single alumnus at their target company. ReferNet closes that gap.
                </p>
              </div>

              {/* Dual CTA Cards */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <button
                  onClick={handleStudentClick}
                  className="group relative bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  I'm a Student
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={handleAlumniClick}
                  className="group relative bg-gray-100 text-gray-900 px-6 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2 border border-gray-300"
                >
                  I'm an Alumnus
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right: Hero Visual */}
            <div className="relative h-96 md:h-full hidden md:block">
              <img
                src="/images/hero.jpeg"
                alt="ReferNet Hero"
                className="w-full h-full object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Traction Dashboard - Live Stats */}
      <section id="impact" className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real impact, real numbers
            </h2>
            <p className="text-lg text-gray-600">
              See how ReferNet is already changing careers
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {/* Stat 1: Alumni Registered */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-blue-600" />
                <span className="text-3xl font-bold text-blue-600">
                  {trackedStats.alumniRegistered}
                </span>
              </div>
              <p className="text-gray-600 font-medium">Alumni Registered</p>
              <p className="text-sm text-gray-500 mt-2">From top companies</p>
            </div>

            {/* Stat 2: Requests Sent */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <Zap className="w-8 h-8 text-amber-600" />
                <span className="text-3xl font-bold text-amber-600">
                  {trackedStats.requestsSent}
                </span>
              </div>
              <p className="text-gray-600 font-medium">Requests Sent</p>
              <p className="text-sm text-gray-500 mt-2">This month alone</p>
            </div>

            {/* Stat 3: Referrals Accepted */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <span className="text-3xl font-bold text-green-600">
                  {trackedStats.referralsAccepted}
                </span>
              </div>
              <p className="text-gray-600 font-medium">Referrals Accepted</p>
              <p className="text-sm text-gray-500 mt-2">Moving forward</p>
            </div>

            {/* Stat 4: Success Rate */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 text-purple-600 flex items-center justify-center">
                  <span className="text-xl font-bold">%</span>
                </div>
                <span className="text-3xl font-bold text-purple-600">
                  {trackedStats.successRate}%
                </span>
              </div>
              <p className="text-gray-600 font-medium">Success Rate</p>
              <p className="text-sm text-gray-500 mt-2">Referral to interview</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How ReferNet works
            </h2>
            <p className="text-lg text-gray-600">
              Three simple steps to your next opportunity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Build Your Profile</h3>
              <p className="text-gray-600">
                Tell us your branch, target company, and interests. Upload your resume for smarter matches.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">See Your Matches</h3>
              <p className="text-gray-600">
                Get a ranked list of alumni at your target company who are ready to help. See why each match is perfect.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Send Referral Requests</h3>
              <p className="text-gray-600">
                Select multiple alumni and send one bulk request. Track status on your personal dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by students from top colleges
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Isha Patel',
                role: 'Final Year, Computer Science',
                college: 'BITS Pilani',
                quote:
                  'Got a referral to Google in 2 weeks. ReferNet made it so easy to find the right person.',
              },
              {
                name: 'Rohan Gupta',
                role: 'Pre-final Year, IT',
                college: 'NIT Delhi',
                quote:
                  'The matching algorithm is spot-on. Every alumnus I reached out to was genuinely interested.',
              },
              {
                name: 'Priya Singh',
                role: 'Final Year, Electronics',
                college: 'IITB',
                quote:
                  'Transparent scoring made me confident in my choices. No more cold emails!',
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.college}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get referred?</h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Join students and alumni who are already making career breakthroughs through ReferNet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleStudentClick}
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3"
            >
              Start as Student
            </Button>
            <Button
              onClick={handleAlumniClick}
              variant="outline"
              className="border-white text-white hover:bg-blue-700 font-semibold px-8 py-3"
            >
              Start as Alumnus
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
        <div className="container text-center text-sm">
          <p>&copy; 2026 ReferNet. Turning alumni networks into career advantages.</p>
        </div>
      </footer>
    </div>
  );
}