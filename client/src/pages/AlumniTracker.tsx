import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Input } from '@/components/ui/input';
import { useReferNet } from '@/contexts/ReferNetContext';

/**
 * Alumni Tracking System
 * Shows every registered alumnus, their company/role, how many
 * requests they've received, and how many they've accepted.
 */

export default function AlumniTracker() {
  const { state, alumni } = useReferNet();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');

  const requests = state.referralRequests || [];

  const getRequestsForAlumnus = (alumId: string) =>
    requests.filter((r: any) => r.alumniIds?.includes(alumId));

  const filteredAlumni = alumni.filter((a: any) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.company.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = companyFilter ? a.company === companyFilter : true;
    return matchesSearch && matchesCompany;
  });

  const companies: string[] = Array.from(
    new Set(alumni.map((a: any) => a.company as string))
  );

  const activeReferrers = alumni.filter((a: any) => a.openToReferring).length;
  const totalReceived = requests.reduce(
    (sum: number, r: any) => sum + (r.alumniIds?.length || 0),
    0
  );
  const totalAccepted = requests.filter((r: any) => r.status === 'accepted').length;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <button
            onClick={() => setLocation('/')}
            className="flex items-center gap-2 hover:opacity-70 transition"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="font-bold text-lg text-gray-900">ReferNet</span>
          </button>
          <div className="text-sm text-gray-600">Alumni Tracking System</div>
        </div>
      </header>

      <div className="container py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Alumni Tracker</h1>
        <p className="text-gray-600 mb-8">
          Every registered alumnus, their referral activity, and response behavior.
        </p>

        {/* Summary stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{alumni.length}</p>
            <p className="text-sm text-gray-600 mt-1">Alumni registered</p>
          </div>
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{activeReferrers}</p>
            <p className="text-sm text-gray-600 mt-1">Open to referring</p>
          </div>
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{totalReceived}</p>
            <p className="text-sm text-gray-600 mt-1">Requests received</p>
          </div>
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{totalAccepted}</p>
            <p className="text-sm text-gray-600 mt-1">Referrals accepted</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <Input
            placeholder="Search by name or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="">All companies</option>
            {companies.map((c: string) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Company</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Branch</th>
                <th className="text-left px-4 py-3">Requests Received</th>
                <th className="text-left px-4 py-3">Accepted</th>
                <th className="text-left px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlumni.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-500">
                    No alumni match this filter yet.
                  </td>
                </tr>
              ) : (
                filteredAlumni.map((a: any) => {
                  const alumRequests = getRequestsForAlumnus(a.id);
                  const accepted = alumRequests.filter(
                    (r: any) => r.status === 'accepted'
                  ).length;
                  return (
                    <tr
                      key={a.id}
                      className="border-t border-gray-200 hover:bg-blue-50 transition"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">{a.name}</td>
                      <td className="px-4 py-3 text-gray-600">{a.company}</td>
                      <td className="px-4 py-3 text-gray-600">{a.role}</td>
                      <td className="px-4 py-3 text-gray-600">{a.branch}</td>
                      <td className="px-4 py-3 text-gray-600">{alumRequests.length}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            accepted > 0
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {accepted}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            a.openToReferring
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {a.openToReferring ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}