'use client'

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, TrendingUp, Users, X } from "lucide-react";
import { useAuthContext } from "@/contexts/AuthContext";

interface BiasAlert {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  message: string;
  recommendations: string[];
  detected_at: string;
}

interface BiasMetrics {
  gender_balance: { male: number; female: number; unknown: number };
  university_diversity: number;
  experience_distribution: { junior: number; mid: number; senior: number };
  overall_fairness_score: number;
}

export function BiasDetectionDashboard({ candidates }: { candidates: any[] }) {
  const { getToken } = useAuthContext();
  const [biasAlerts, setBiasAlerts] = useState<BiasAlert[]>([]);
  const [biasMetrics, setBiasMetrics] = useState<BiasMetrics | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runBiasAnalysis = async () => {
    if (candidates.length === 0) return;

    setIsAnalyzing(true);
    try {
      const token = getToken();
      
      // Prepare candidate data for bias analysis
      const candidateData = candidates.map(c => ({
        name: c.full_name || c.email,
        skills: c.skills,
        experience_years: c.experience_years,
        education: { institution: "Unknown" }, // Would get from detailed profile
        resume_text: c.skills.join(' ') // Simplified
      }));

      // Call your bias detection service
      const response = await fetch(`${process.env.NEXT_PUBLIC_BIAS_API_URL}/api/v1/bias/detect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidates: candidateData,
          job_id: "current_pool",
          organization_id: "org_123"
        })
      });

      if (response.ok) {
        const biasData = await response.json();
        
        // Convert to alerts format
        const alerts: BiasAlert[] = [];
        if (biasData.overall_bias_detected) {
          alerts.push({
            id: `bias_${Date.now()}`,
            type: 'overall',
            severity: biasData.bias_score > 60 ? 'high' : biasData.bias_score > 30 ? 'medium' : 'low',
            message: `Bias detected in candidate pool (Score: ${biasData.bias_score}%)`,
            recommendations: biasData.priority_recommendations,
            detected_at: new Date().toISOString()
          });
        }

        setBiasAlerts(alerts);
        
        // Set metrics
        setBiasMetrics({
          gender_balance: biasData.detailed_analysis.gender.stats,
          university_diversity: biasData.detailed_analysis.university.unique_institutions,
          experience_distribution: biasData.detailed_analysis.experience.stats,
          overall_fairness_score: 100 - biasData.bias_score
        });
      }
    } catch (error) {
      console.error('Bias analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (candidates.length > 0) {
      runBiasAnalysis();
      // Auto-run every 2 minutes when candidates change
      const interval = setInterval(runBiasAnalysis, 120000);
      return () => clearInterval(interval);
    }
  }, [candidates]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-300 bg-red-50 text-red-800';
      case 'medium': return 'border-yellow-300 bg-yellow-50 text-yellow-800';
      case 'low': return 'border-blue-300 bg-blue-50 text-blue-800';
      default: return 'border-gray-300 bg-gray-50 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Bias Alerts */}
      {biasAlerts.length > 0 && (
        <div className="space-y-3">
          {biasAlerts.map((alert) => (
            <Alert key={alert.id} className={getSeverityColor(alert.severity)}>
              <AlertTriangle className="h-4 w-4" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <AlertDescription className="font-medium">
                    {alert.message}
                  </AlertDescription>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setBiasAlerts(prev => prev.filter(a => a.id !== alert.id))}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                {alert.recommendations.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs font-medium mb-1">Recommendations:</p>
                    <ul className="text-xs space-y-1">
                      {alert.recommendations.slice(0, 3).map((rec, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="mr-1">•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Alert>
          ))}
        </div>
      )}

      {/* Bias Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Fairness Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${
              (biasMetrics?.overall_fairness_score || 0) >= 80 ? 'text-green-600' :
              (biasMetrics?.overall_fairness_score || 0) >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {biasMetrics?.overall_fairness_score || 0}%
            </div>
            <p className="text-xs text-muted-foreground">Overall bias-free score</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Gender Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Male: {biasMetrics?.gender_balance.male || 0}</span>
                <span>Female: {biasMetrics?.gender_balance.female || 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ 
                    width: `${((biasMetrics?.gender_balance.female || 0) / 
                           ((biasMetrics?.gender_balance.male || 0) + (biasMetrics?.gender_balance.female || 0)) * 100) || 0}%` 
                  }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">University Diversity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {biasMetrics?.university_diversity || 0}
            </div>
            <p className="text-xs text-muted-foreground">Unique institutions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Analysis Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              size="sm" 
              onClick={runBiasAnalysis} 
              disabled={isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <TrendingUp className="w-3 h-3 mr-2" />
                  Re-analyze
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
