import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { useReferNet } from '@/contexts/ReferNetContext';
import { BRANCHES, COMPANIES, INTERESTS } from '@/lib/types';
import { ArrowRight, Upload, X } from 'lucide-react';

/**
 * Profile Builder Page - Dual Mode (Student / Alumni)
 * Design: Form on left, live progress bar on right
 * Features: Tag selection, resume upload, progress tracking
 */

export default function ProfileBuilder() {
  const { state, submitStudentProfile, submitAlumniProfile } = useReferNet();
  const [, setLocation] = useLocation();

  const isStudent = state.userType === 'student';
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Student form state
  const [studentForm, setStudentForm] = useState({
    name: '',
    branch: '',
    targetCompany: '',
    targetRole: '',
    interests: [] as string[],
  });

  // Alumni form state
  const [alumniForm, setAlumniForm] = useState({
    name: '',
    company: '',
    role: '',
    branch: '',
    expertise: [] as string[],
    openToReferring: true,
  });

  // Calculate completion percentage for student
  const calculateStudentCompletion = () => {
    const fields = [
      studentForm.name,
      studentForm.branch,
      studentForm.targetCompany,
      studentForm.targetRole,
      studentForm.interests.length > 0,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  };

  // Calculate completion percentage for alumni
  const calculateAlumniCompletion = () => {
    const fields = [
      alumniForm.name,
      alumniForm.company,
      alumniForm.role,
      alumniForm.branch,
      alumniForm.expertise.length > 0,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  };

  const completion = isStudent ? calculateStudentCompletion() : calculateAlumniCompletion();

  const handleStudentChange = (field: string, value: any) => {
    setStudentForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAlumniChange = (field: string, value: any) => {
    setAlumniForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleStudentInterest = (interest: string) => {
    setStudentForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const toggleAlumniExpertise = (expertise: string) => {
    setAlumniForm((prev) => ({
      ...prev,
      expertise: prev.expertise.includes(expertise)
        ? prev.expertise.filter((e) => e !== expertise)
        : [...prev.expertise, expertise],
    }));
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFile(file);
      // Simulate skill extraction from resume
      const extractedSkills = ['Python', 'JavaScript', 'React', 'Data Analysis'];
      setStudentForm((prev) => {
        const combined = [...prev.interests, ...extractedSkills];
        const unique = Array.from(new Set(combined));
        return {
          ...prev,
          interests: unique,
        };
      });
    }
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (completion < 80) {
      alert('Please fill in at least 80% of the form');
      return;
    }
    const profile = {
      id: `student-${Date.now()}`,
      name: studentForm.name,
      branch: studentForm.branch,
      targetCompany: studentForm.targetCompany,
      targetRole: studentForm.targetRole,
      interests: studentForm.interests,
      skills: resumeFile ? ['Python', 'JavaScript', 'React', 'Data Analysis'] : [],
      completionPercentage: completion,
    };
    submitStudentProfile(profile);
    setLocation('/matches');
  };

  const handleAlumniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (completion < 80) {
      alert('Please fill in at least 80% of the form');
      return;
    }
    const profile = {
      id: `alumni-${Date.now()}`,
      name: alumniForm.name,
      company: alumniForm.company,
      role: alumniForm.role,
      branch: alumniForm.branch,
      expertise: alumniForm.expertise,
      openToReferring: alumniForm.openToReferring,
      yearsOfExperience: 3,
    };
    submitAlumniProfile(profile);
    setLocation('/alumni-dashboard');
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
          <div className="text-sm text-gray-600">
            {isStudent ? 'Student Profile' : 'Alumni Profile'}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Left: Form (2/3 width) */}
          <div className="md:col-span-2">
            <form onSubmit={isStudent ? handleStudentSubmit : handleAlumniSubmit} className="space-y-8">
              {isStudent ? (
                // Student Form
                <>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Profile</h1>
                    <p className="text-gray-600">
                      Tell us about yourself so we can find the perfect alumni match.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-semibold">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g., Isha Patel"
                      value={studentForm.name}
                      onChange={(e) => handleStudentChange('name', e.target.value)}
                      required
                    />
                  </div>

                  {/* Branch */}
                  <div className="space-y-2">
                    <Label htmlFor="branch" className="font-semibold">
                      Branch
                    </Label>
                    <select
                      id="branch"
                      value={studentForm.branch}
                      onChange={(e) => handleStudentChange('branch', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select your branch</option>
                      {BRANCHES.map((branch) => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Target Company */}
                  <div className="space-y-2">
                    <Label htmlFor="targetCompany" className="font-semibold">
                      Target Company
                    </Label>
                    <select
                      id="targetCompany"
                      value={studentForm.targetCompany}
                      onChange={(e) => handleStudentChange('targetCompany', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select target company</option>
                      {COMPANIES.map((company) => (
                        <option key={company} value={company}>
                          {company}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Target Role */}
                  <div className="space-y-2">
                    <Label htmlFor="targetRole" className="font-semibold">
                      Target Role
                    </Label>
                    <Input
                      id="targetRole"
                      placeholder="e.g., Software Engineer, Product Manager"
                      value={studentForm.targetRole}
                      onChange={(e) => handleStudentChange('targetRole', e.target.value)}
                      required
                    />
                  </div>

                  {/* Interests */}
                  <div className="space-y-3">
                    <Label className="font-semibold">Interests & Skills</Label>
                    <p className="text-sm text-gray-600">
                      Select areas you're interested in (or upload a resume to auto-detect)
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {INTERESTS.map((interest) => (
                        <label
                          key={interest}
                          className="flex items-center gap-2 cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-blue-50 transition"
                        >
                          <Checkbox
                            checked={studentForm.interests.includes(interest)}
                            onCheckedChange={() => toggleStudentInterest(interest)}
                          />
                          <span className="text-sm text-gray-700">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Resume Upload */}
                  <div className="space-y-3 p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-2">
                      <Upload className="w-5 h-5 text-blue-600" />
                      <Label className="font-semibold cursor-pointer">
                        Upload Your Resume
                      </Label>
                    </div>
                    <p className="text-sm text-gray-600">
                      We'll extract skills to improve your matches (optional)
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {resumeFile && (
                      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <span className="text-sm text-green-700 font-medium">
                          ✓ {resumeFile.name} uploaded
                        </span>
                        <button
                          type="button"
                          onClick={() => setResumeFile(null)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                // Alumni Form
                <>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Become a Mentor</h1>
                    <p className="text-gray-600">
                      Help junior students get hired. Your profile will be visible to students at your company.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-semibold">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g., Priya Sharma"
                      value={alumniForm.name}
                      onChange={(e) => handleAlumniChange('name', e.target.value)}
                      required
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <Label htmlFor="company" className="font-semibold">
                      Current Company
                    </Label>
                    <select
                      id="company"
                      value={alumniForm.company}
                      onChange={(e) => handleAlumniChange('company', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select company</option>
                      {COMPANIES.map((company) => (
                        <option key={company} value={company}>
                          {company}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Role */}
                  <div className="space-y-2">
                    <Label htmlFor="role" className="font-semibold">
                      Your Role
                    </Label>
                    <Input
                      id="role"
                      placeholder="e.g., Software Engineer, Product Manager"
                      value={alumniForm.role}
                      onChange={(e) => handleAlumniChange('role', e.target.value)}
                      required
                    />
                  </div>

                  {/* Branch */}
                  <div className="space-y-2">
                    <Label htmlFor="branch" className="font-semibold">
                      Your Branch (at college)
                    </Label>
                    <select
                      id="branch"
                      value={alumniForm.branch}
                      onChange={(e) => handleAlumniChange('branch', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select your branch</option>
                      {BRANCHES.map((branch) => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Expertise */}
                  <div className="space-y-3">
                    <Label className="font-semibold">Areas of Expertise</Label>
                    <p className="text-sm text-gray-600">
                      Select areas where you can help juniors
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {INTERESTS.map((interest) => (
                        <label
                          key={interest}
                          className="flex items-center gap-2 cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-blue-50 transition"
                        >
                          <Checkbox
                            checked={alumniForm.expertise.includes(interest)}
                            onCheckedChange={() => toggleAlumniExpertise(interest)}
                          />
                          <span className="text-sm text-gray-700">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Open to Referring */}
                  <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <Checkbox
                      checked={alumniForm.openToReferring}
                      onCheckedChange={(checked: boolean) => handleAlumniChange('openToReferring', checked)}
                    />
                    <label className="text-sm text-gray-700 cursor-pointer">
                      <span className="font-semibold">I'm open to referring</span>
                      <p className="text-gray-600 mt-1">
                        When enabled, you'll be visible to matching students
                      </p>
                    </label>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 flex items-center justify-center gap-2"
              >
                {completion < 100 ? `Complete Profile (${completion}%)` : 'Find Matches'}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>

          {/* Right: Progress Sidebar (1/3 width) */}
          <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Profile Completion</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {completion}% complete
                </p>
                <Progress value={completion} className="h-3" />
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    studentForm.name || alumniForm.name ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    ✓
                  </div>
                  <span className="text-gray-700">Name</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    studentForm.branch || alumniForm.branch ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    ✓
                  </div>
                  <span className="text-gray-700">Branch</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    studentForm.targetCompany || alumniForm.company ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    ✓
                  </div>
                  <span className="text-gray-700">{isStudent ? 'Target Company' : 'Company'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    studentForm.targetRole || alumniForm.role ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    ✓
                  </div>
                  <span className="text-gray-700">{isStudent ? 'Target Role' : 'Role'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    studentForm.interests.length > 0 || alumniForm.expertise.length > 0 ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    ✓
                  </div>
                  <span className="text-gray-700">{isStudent ? 'Interests' : 'Expertise'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-300">
                <p className="text-xs text-gray-600 text-center">
                  {completion >= 80
                    ? '🎉 You\'re ready to continue!'
                    : `Fill in ${Math.ceil((100 - completion) / 20) * 20}% more to continue`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}