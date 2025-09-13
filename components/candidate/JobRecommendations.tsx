'use client'

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, DollarSign, Clock, ExternalLink } from "lucide-react";

interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  salary_range: string;
  match_score: number;
  required_skills: string[];
  posted_date: string;
  job_type: string;
}

export function JobRecommendations() {
  const [jobs, setJobs] = useState<JobRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  // Simulate real-time job fetching based on profile
  useEffect(() => {
    const fetchRecommendations = () => {
      setLoading(true);
      // Simulate API call - replace with actual job matching service
      setTimeout(() => {
        setJobs([
          {
            id: '1',
            title: 'Senior Full Stack Developer',
            company: 'TechCorp Inc.',
            location: 'San Francisco, CA',
            salary_range: '$120k - $150k',
            match_score: 92,
            required_skills: ['React', 'Node.js', 'Python', 'PostgreSQL'],
            posted_date: '2 days ago',
            job_type: 'Full-time'
          },
          {
            id: '2',
            title: 'Frontend React Developer',
            company: 'StartupXYZ',
            location: 'Remote',
            salary_range: '$90k - $120k',
            match_score: 87,
            required_skills: ['React', 'TypeScript', 'CSS'],
            posted_date: '1 day ago',
            job_type: 'Contract'
          }
        ]);
        setLoading(false);
      }, 1000);
    };

    fetchRecommendations();
    // Update every 5 minutes
    const interval = setInterval(fetchRecommendations, 300000);
    return () => clearInterval(interval);
  }, []);

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100";
    if (score >= 75) return "text-blue-600 bg-blue-100";
    return "text-yellow-600 bg-yellow-100";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Briefcase className="w-5 h-5 mr-2" />
            Recommended Jobs
          </CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse border rounded-lg p-4">
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="border rounded-lg p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{job.title}</h3>
                    <p className="text-sm text-slate-600">{job.company}</p>
                  </div>
                  <Badge className={`${getMatchColor(job.match_score)} border-0`}>
                    {job.match_score}% match
                  </Badge>
                </div>

                <div className="flex items-center space-x-4 text-xs text-slate-500 mb-3">
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {job.location}
                  </span>
                  <span className="flex items-center">
                    <DollarSign className="w-3 h-3 mr-1" />
                    {job.salary_range}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {job.posted_date}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {job.required_skills.slice(0, 4).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {job.job_type}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Apply
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
