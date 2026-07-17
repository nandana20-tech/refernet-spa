import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useReferNet } from '@/contexts/ReferNetContext';
import { CheckCircle, Clock, XCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Dashboard Page - Student View
 * Shows referral requests, stats, and status tracking
 */

export default function Dashboard() {
  const { state, updateRequestStatus } = useReferNet();
  const [, setLocation] = useLocation();

  if (!state.studentProfile) {
    setLocation('/');
    return null;
  }

  const requests = state.referralRequests;
  const acceptedCount = requests.filter((r) => r.status === 'accepted').length;
  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const successRate = requests.length > 0 ? Math.round((acceptedCount / requests.length) * 100) : 0;

  const handleSimulateAcceptance = (requestId: string) => {
    updateRequestStatus(requestId, 'accepted');
    toast.success('Referral accepted! 🎉');
  };

  return (
    <div className="min-h-screen bg-white">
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
          <div className="text-sm text-gray-600">My Referral Dashboard</div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-12">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Referral Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Track all your referral requests and see who's interested in helping you.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {/* Total Requests */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-600">Total Requests</span>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-900">{requests.length}</p>
            <p className="text-xs text-blue-600 mt-2">Sent to alumni</p>
          </div>

          {/* Pending */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-amber-600">Pending</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-amber-900">{pendingCount}</p>
            <p className="text-xs text-amber-600 mt-2">Awaiting response</p>
          </div>

          {/* Accepted */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-600">Accepted</span>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-900">{acceptedCount}</p>
            <p className="text-xs text-green-600 mt-2">Ready to help</p>
          </div>

          {/* Success Rate */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-purple-600">Success Rate</span>
              <span className="text-lg font-bold text-purple-600">%</span>
            </div>
            <p className="text-3xl font-bold text-purple-900">{successRate}%</p>
            <p className="text-xs text-purple-600 mt-2">Acceptance rate</p>
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Requests</h2>

          {requests.length > 0 ? (
            requests.map((request) => (
              <div
                key={request.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {request.alumniIds.length} alumni selected
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                          request.status === 'accepted'
                            ? 'bg-green-100 text-green-700'
                            : request.status === 'pending'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {request.status === 'accepted' && (
                          <>
                            <CheckCircle className="w-3 h-3" />
                            Accepted
                          </>
                        )}
                        {request.status === 'pending' && (
                          <>
                            <Clock className="w-3 h-3" />
                            Pending
                          </>
                        )}
                        {request.status === 'rejected' && (
                          <>
                            <XCircle className="w-3 h-3" />
                            Rejected
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Sent on {new Date(request.timestamp).toLocaleDateString()} at{' '}
                      {new Date(request.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  {/* Action Button */}
                  {request.status === 'pending' && (
                    <Button
                      onClick={() => handleSimulateAcceptance(request.id)}
                      variant="outline"
                      className="text-green-600 border-green-200 hover:bg-green-50"
                    >
                      Simulate Acceptance
                    </Button>
                  )}
                </div>
              </div>
            ))
          ) : (
            // Empty State
            <div className="text-center py-16 space-y-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center">
                <span className="text-4xl">📋</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">No requests yet</h2>
              <p className="text-gray-600 max-w-md mx-auto">
                You haven't sent any referral requests yet. Start by building your profile and finding matches!
              </p>
              <Button
                onClick={() => setLocation('/profile')}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 flex items-center gap-2 mx-auto"
              >
                Build Profile
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* CTA Section */}
        {requests.length > 0 && (
          <div className="mt-12 p-8 bg-blue-50 border border-blue-200 rounded-lg text-center space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">
              Want to find more matches?
            </h3>
            <p className="text-gray-600">
              Update your profile or search for alumni at other companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setLocation('/profile')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2"
              >
                Update Profile
              </Button>
              <Button
                onClick={() => setLocation('/')}
                variant="outline"
                className="border-blue-300 text-blue-600 hover:bg-blue-100 font-semibold px-6 py-2"
              >
                Back to Home
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
