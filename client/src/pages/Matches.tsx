import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useReferNet } from '@/contexts/ReferNetContext';
import { findMatches } from '@/lib/matching';
import { ArrowRight, CheckCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Matches Page
 * Shows ranked alumni matches with score badges and "Why Matched" tags
 * Design: Flowing card layout with sticky action bar at bottom
 */

export default function Matches() {
  const { state, alumni, toggleAlumniSelection, sendReferralRequests } = useReferNet();
  const [, setLocation] = useLocation();

  if (!state.studentProfile) {
    setLocation('/');
    return null;
  }

  // Compute matches live
  const matches = useMemo(() => {
    return findMatches(state.studentProfile!, alumni);
  }, [state.studentProfile, alumni]);

  const selectedCount = state.selectedAlumniIds.size;
  const isLoading = false;

  const handleSendRequests = () => {
    if (selectedCount === 0) {
      toast.error('Please select at least one alumnus');
      return;
    }

    sendReferralRequests(state.studentProfile!.id);
    toast.success(`Referral request sent to ${selectedCount} alumni!`);
    setTimeout(() => {
      setLocation('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLocation('/')}
              className="flex items-center gap-2 hover:opacity-70 transition"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="font-bold text-lg text-gray-900">ReferNet</span>
            </button>
          </div>
          <div className="text-sm text-gray-600">
            {state.studentProfile.targetCompany} • {matches.length} matches found
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-12">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Perfect Matches
          </h1>
          <p className="text-lg text-gray-600">
            We found {matches.length} alumni at {state.studentProfile.targetCompany} who match your profile.
            Select who you'd like to reach out to.
          </p>
        </div>

        {/* Matches List */}
        {matches.length > 0 ? (
          <div className="space-y-4">
            {matches.map((match) => {
              const isSelected = state.selectedAlumniIds.has(match.alumnus.id);
              const scorePercentage = match.score;
              const scoreColor =
                scorePercentage >= 80
                  ? 'text-green-600 bg-green-50'
                  : scorePercentage >= 60
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-amber-600 bg-amber-50';

              return (
                <div
                  key={match.alumnus.id}
                  className={`p-6 border-2 rounded-lg transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => toggleAlumniSelection(match.alumnus.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <div className="pt-1">
                      <Checkbox checked={isSelected} onChange={() => {}} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Name & Role */}
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {match.alumnus.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {match.alumnus.role} at {match.alumnus.company}
                          </p>
                        </div>

                        {/* Score Badge */}
                        <div
                          className={`flex items-center justify-center w-16 h-16 rounded-full font-bold text-lg ${scoreColor}`}
                        >
                          {scorePercentage}%
                        </div>
                      </div>

                      {/* Why Matched Tags */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {match.reasons.map((reason, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                          >
                            <CheckCircle className="w-3 h-3 text-green-600" />
                            {reason.label}
                          </span>
                        ))}
                      </div>

                      {/* Expertise */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {match.alumnus.expertise.slice(0, 3).map((exp) => (
                          <span
                            key={exp}
                            className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                          >
                            {exp}
                          </span>
                        ))}
                        {match.alumnus.expertise.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            +{match.alumnus.expertise.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-16 space-y-4">
            <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">No matches yet</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Try broadening your interests or targeting a different company to see more alumni.
            </p>
            <Button
              onClick={() => setLocation('/profile')}
              variant="outline"
              className="mt-4"
            >
              Update Profile
            </Button>
          </div>
        )}
      </div>

      {/* Sticky Action Bar */}
      {matches.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="container py-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {selectedCount === 0 ? (
                <span>Select alumni to send referral requests</span>
              ) : (
                <span className="font-semibold text-gray-900">
                  {selectedCount} alumni selected
                </span>
              )}
            </div>
            <Button
              onClick={handleSendRequests}
              disabled={selectedCount === 0 || isLoading}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Requests
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
