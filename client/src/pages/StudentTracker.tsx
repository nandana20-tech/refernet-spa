import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Input } from '@/components/ui/input';
import { useReferNet } from '@/contexts/ReferNetContext';

/**
 * Student Tracking System
 * Shows every registered student, their target company/role,
 * how many referral requests they've sent, and how many were accepted.
 */

export default function StudentTracker() {
  const { state, students } = useReferNet();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('');

  const requests = state.referralRequests || [];

  const getRequestsForStudent = (studentId: string) =>
    requests.filter((r: any) => r.studentId === studentId);

  const filteredStudents = students.filter((s: any) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      (s.targetCompany || '').toLowerCase().includes(search.toLowerCase());
    const matchesBranch = branchFilter ? s.branch === branchFilter : true;
    return matchesSearch && matchesBranch;
  });

  const branches: string[] = Array.from(
    new Set(students.map((s: any) => s.branch as string))
  );

  const totalRequests = requests.length;
  const acceptedRequests = requests.filter((r: any) => r.status === 'accepted').length;
  const responseRate = totalRequests
    ? Math.round((acceptedRequests / totalRequests) * 100)
    : 0;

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
          <div className="text-sm text-gray-600">Student Tracking System</div>
        </div>
      </header>

      <div className="container py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Student Tracker</h1>
        <p className="text-gray-600 mb-8">
          Every registered student, their target company, and their referral activity.
        </p>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{students.length}</p>
            <p className="text-sm text-gray-600 mt-1">Students registered</p>
          </div>
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{totalRequests}</p>
            <p className="text-sm text-gray-600 mt-1">Referral requests sent</p>
          </div>
          <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{responseRate}%</p>
            <p className="text-sm text-gray-600 mt-1">Response rate</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <Input
            placeholder="Search by name or target company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="">All branches</option>
            {branches.map((b: string) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Branch</th>
                <th className="text-left px-4 py-3">Target Company</th>
                <th className="text-left px-4 py-3">Target Role</th>
                <th className="text-left px-4 py-3">Requests Sent</th>
                <th className="text-left px-4 py-3">Accepted</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-500">
                    No students match this filter yet.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s: any) => {
                  const studentRequests = getRequestsForStudent(s.id);
                  const accepted = studentRequests.filter(
                    (r: any) => r.status === 'accepted'
                  ).length;
                  return (
                    <tr
                      key={s.id}
                      className="border-t border-gray-200 hover:bg-blue-50 transition"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">{s.name}</td>
                      <td className="px-4 py-3 text-gray-600">{s.branch}</td>
                      <td className="px-4 py-3 text-gray-600">{s.targetCompany}</td>
                      <td className="px-4 py-3 text-gray-600">{s.targetRole}</td>
                      <td className="px-4 py-3 text-gray-600">{studentRequests.length}</td>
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