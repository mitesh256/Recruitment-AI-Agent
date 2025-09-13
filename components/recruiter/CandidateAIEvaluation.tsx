'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, Target, Clock } from "lucide-react";
import { useAuthContext } from "@/contexts/AuthContext";

interface AIEvaluationResult {
  evaluation_id: string;
  scores: {
    technical_skills: number;
    experience: number;
    cultural_fit: number;
    education: number;
    overall_score: number;
    confidence: number;
  };
  explanation: string;
  timestamp: string;
}

export function CandidateAIEvaluation({ 
  candidate, 
  onEvaluationComplete 
}: { 
  candidate: any;
  onEvaluationComplete?: (result: AIEvaluationResult) => void;
}) {
  const { getToken } = useAuthContext();
  const [evaluation, setEvaluation] = useState<AIEvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const evaluateCandidate = async () => {
    setIsEvaluating(true);
    try {
      const token = getToken();
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_AI_API_URL}/api/v1/ai-evaluation/match`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          job_requirements: {
            title: "Software Developer", // Would come from job posting
            required_skills: ["Python", "JavaScript", "React"],
            required_experience: 3,
            description: "Full-stack developer position"
          },
          candidate_profile: {
            name: candidate.full_name,
            skills: candidate.skills,
            experience_years: candidate.experience_years,
            education: { degree: "Bachelor" }
          },
          resume_content: candidate.skills.join(' ') + ' ' + candidate.experience_years + ' years experience'
        })
      });

      if (response.ok) {
        const result = await response.json();
        setEvaluation(result);
        onEvaluationComplete?.(result);
      }
    } catch (error) {
      console.error('AI evaluation failed:', error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-base">
            <Brain className="w-4 h-4 mr-2" />
            AI Evaluation
          </CardTitle>
          <Button 
            size="sm" 
            onClick={evaluateCandidate}
            disabled={isEvaluating}
            variant={evaluation ? "outline" : "default"}
          >
            {isEvaluating ? (
              <>
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Evaluating...
              </>
            ) : (
              <>
                <Zap className="w-3 h-3 mr-2" />
                {evaluation ? 'Re-evaluate' : 'Evaluate'}
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {evaluation ? (
          <div className="space-y-4">
            {/* Overall Score */}
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <div className={`text-2xl font-bold ${getScoreColor(evaluation.scores.overall_score)}`}>
                {evaluation.scores.overall_score}%
              </div>
              <p className="text-xs text-slate-600">Overall Match</p>
              <p className="text-xs text-slate-500">
                Confidence: {evaluation.scores.confidence}%
              </p>
            </div>

            {/* Detailed Scores */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Technical Skills</span>
                <span className={`font-medium ${getScoreColor(evaluation.scores.technical_skills)}`}>
                  {evaluation.scores.technical_skills}%
                </span>
              </div>
              <Progress value={evaluation.scores.technical_skills} className="h-1" />

              <div className="flex items-center justify-between text-sm">
                <span>Experience</span>
                <span className={`font-medium ${getScoreColor(evaluation.scores.experience)}`}>
                  {evaluation.scores.experience}%
                </span>
              </div>
              <Progress value={evaluation.scores.experience} className="h-1" />

              <div className="flex items-center justify-between text-sm">
                <span>Cultural Fit</span>
                <span className={`font-medium ${getScoreColor(evaluation.scores.cultural_fit)}`}>
                  {evaluation.scores.cultural_fit}%
                </span>
              </div>
              <Progress value={evaluation.scores.cultural_fit} className="h-1" />
            </div>

            {/* AI Explanation */}
            <div className="p-2 bg-blue-50 rounded text-xs">
              <p className="font-medium text-blue-900 mb-1">AI Analysis:</p>
              <p className="text-blue-800">{evaluation.explanation}</p>
            </div>

            {/* Timestamp */}
            <div className="flex items-center text-xs text-slate-500">
              <Clock className="w-3 h-3 mr-1" />
              Evaluated: {new Date(evaluation.timestamp).toLocaleString()}
            </div>
          </div>
        ) : (
          <div className="text-center py-4 text-slate-500">
            <Brain className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Click "Evaluate" to run AI analysis</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
