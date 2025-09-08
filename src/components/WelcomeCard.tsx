import { component$ } from '@builder.io/qwik';
import type { WelcomeCardProps } from '../types';

export const WelcomeCard = component$<WelcomeCardProps>(({ 
  recruiter, 
  company, 
  job, 
  candidateName = 'there' 
}) => {
  return (
    <div class="card-interview max-w-2xl mx-auto">
      <div class="card-body p-8">
        {/* Company Header */}
        <div class="flex items-center gap-4 mb-6">
          <div class="avatar">
            <div class="w-16 h-16 rounded-full overflow-hidden bg-base-200">
              <img 
                src={company.logo} 
                alt={`${company.name} logo`}
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900">
              {company.name}
            </h1>
            <p class="text-gray-600 text-sm">
              {company.industry} • {company.size}
            </p>
          </div>
        </div>

        {/* Welcome Message */}
        <div class="text-center mb-8">
          <div class="text-4xl mb-4 animate-float">👋</div>
          <h2 class="text-3xl font-bold text-gradient mb-2">
            Hi {candidateName}!
          </h2>
          <p class="text-lg text-gray-700">
            Let's find the perfect time to meet and discuss your future with us.
          </p>
        </div>

        {/* Job & Recruiter Info */}
        <div class="grid md:grid-cols-2 gap-6">
          {/* Job Details */}
          <div class="bg-base-200/50 rounded-lg p-4">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl">💼</span>
              <h3 class="font-semibold text-gray-900">Position</h3>
            </div>
            <div class="space-y-2">
              <p class="font-medium text-primary">
                {job.title}
              </p>
              <p class="text-sm text-gray-600">
                {job.department} • {job.type}
              </p>
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <span>📍</span>
                <span>{job.location}</span>
                {job.remote && (
                  <span class="badge badge-success badge-sm">Remote OK</span>
                )}
              </div>
              {job.salary && (
                <p class="text-sm font-medium text-success">
                  {job.salary}
                </p>
              )}
            </div>
          </div>

          {/* Recruiter Details */}
          <div class="bg-base-200/50 rounded-lg p-4">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl">👨‍💼</span>
              <h3 class="font-semibold text-gray-900">Your Interviewer</h3>
            </div>
            <div class="flex items-start gap-3">
              <div class="avatar">
                <div class="w-12 h-12 rounded-full overflow-hidden bg-base-300">
                  <img 
                    src={recruiter.profileImage} 
                    alt={`${recruiter.name} profile`}
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">
                  {recruiter.name}
                </p>
                <p class="text-sm text-gray-600 mb-1">
                  {recruiter.role}
                </p>
                <p class="text-xs text-gray-600 leading-relaxed">
                  {recruiter.bio}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interview Process Info */}
        <div class="mt-6 p-4 bg-info/10 rounded-lg border border-info/20">
          <div class="flex items-start gap-3">
            <span class="text-xl">ℹ️</span>
            <div>
              <h4 class="font-medium text-gray-900 mb-1">
                What to expect
              </h4>
              <p class="text-sm text-gray-700 leading-relaxed">
                This will be a {job.title.includes('Senior') ? 'technical' : 'casual'} conversation 
                about your experience and how you'd fit into our team. 
                We'll also answer any questions you have about the role and our company.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div class="text-center mt-8">
          <p class="text-gray-700 mb-4">
            Ready to schedule your interview?
          </p>
          <div class="flex items-center justify-center gap-2 text-sm text-gray-500">
            <span>⏱️</span>
            <span>This should take about 2-3 minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
});