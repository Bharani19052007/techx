import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BarChart3, Target, Flame, RefreshCw, TrendingUp, CheckCircle2, AlertCircle, Clock, FileText, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { videoAPI } from "@/services/api";

const Results = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        const { data } = await videoAPI.getVideo(id);
        setVideo(data);
      } catch (err) {
        setError('Failed to load video analysis results');
        console.error('Error fetching video:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchVideoData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading analysis results...</p>
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Error Loading Results</h1>
            <p className="text-muted-foreground mb-4">{error || 'Video not found'}</p>
            <Button onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const analysis = video.analysisResult?.analysis || {};
  const scores = analysis?.scores || {};
  const metrics = analysis?.metrics || {};
  const confusionPoints = analysis?.confusion_points || [];
  const warnings = analysis?.warnings || [];
  const transcript = video.analysisResult?.transcript || '';

  const scoreCards = [
    { 
      label: "Clarity Score", 
      value: `${scores.clarity || 0}%`, 
      icon: Target, 
      description: scores.clarity >= 70 ? "Good clarity" : "Needs improvement",
      color: scores.clarity >= 70 ? "green" : "amber"
    },
    { 
      label: "Engagement Level", 
      value: `${scores.engagement || 0}%`, 
      icon: BarChart3, 
      description: scores.engagement >= 70 ? "Highly engaging" : "Could be more engaging",
      color: scores.engagement >= 70 ? "green" : "blue"
    },
    { 
      label: "Pace Score", 
      value: `${scores.pace || 0}%`, 
      icon: Clock, 
      description: scores.pace >= 70 ? "Good pace" : "Pace needs adjustment",
      color: scores.pace >= 70 ? "green" : "orange"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <Button 
            variant="ghost"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div className="flex gap-2">
            {video.status === 'processing' && (
              <Button 
                variant="outline"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Status
              </Button>
            )}
            <Button 
              variant="outline"
              onClick={() => navigate("/upload")}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Analyze Another
            </Button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Video Info Header */}
          <div className="text-center mb-8 sm:mb-10">
            {video.status === 'completed' ? (
              <>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-green-500" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                  Analysis Complete!
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-2">
                  Here's how your teaching performed and ways to improve
                </p>
                <p className="text-sm text-muted-foreground">
                  Video: {video.title}
                </p>
              </>
            ) : video.status === 'processing' ? (
              <>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <RefreshCw className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500 animate-spin" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                  Processing Video...
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Converting your video to text and analyzing teaching quality
                </p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                  Analysis Failed
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground">
                  {analysis?.error || 'An error occurred during processing'}
                </p>
              </>
            )}
          </div>

          {video.status === 'completed' && analysis && (
            <>
              {/* Score Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
                {scoreCards.map((score, index) => (
                  <Card key={index} className="relative overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 rounded-lg bg-${score.color}-500/10 flex items-center justify-center`}>
                          <score.icon className={`w-6 h-6 text-${score.color}-500`} />
                        </div>
                        <span className="text-2xl font-bold text-foreground">{score.value}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardTitle className="text-lg mb-1">{score.label}</CardTitle>
                      <p className="text-sm text-muted-foreground">{score.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Metrics */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Teaching Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{metrics.wordCount || 0}</div>
                      <div className="text-sm text-muted-foreground">Words</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{metrics.sentenceCount || 0}</div>
                      <div className="text-sm text-muted-foreground">Sentences</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{Math.round(metrics.avgWordsPerSentence || 0)}</div>
                      <div className="text-sm text-muted-foreground">Avg Words/Sentence</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{scores.overall || 0}%</div>
                      <div className="text-sm text-muted-foreground">Overall Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transcript */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Video Transcript
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-h-64 overflow-y-auto bg-muted/30 rounded-lg p-4">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {transcript || 'No transcript available'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* AI Feedback */}
              {analysis.ai_feedback && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-500" />
                      AI Feedback
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg leading-relaxed text-foreground">{analysis.ai_feedback}</p>
                  </CardContent>
                </Card>
              )}

              {/* Suggestions */}
              {analysis.suggestions && analysis.suggestions.length > 0 && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                      Improvement Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysis.suggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                          <p className="text-sm text-green-800 dark:text-green-200">{suggestion}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Weak Points */}
              {analysis.weak_points && analysis.weak_points.length > 0 && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-orange-500" />
                      Areas to Improve
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysis.weak_points.map((point, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                          <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                          <p className="text-sm text-orange-800 dark:text-orange-200">{point}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Warnings and Confusion Points */}
              {(warnings.length > 0 || confusionPoints.length > 0) && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Areas for Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {confusionPoints.map((point, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                          <Flame className="w-5 h-5 text-red-500 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-red-800 dark:text-red-200">
                              Confusion Point at {point.timestamp}
                            </h4>
                            <p className="text-sm text-red-600 dark:text-red-300">
                              {point.reason}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      {warnings.map((warning, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                          <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
                          <div>
                            <p className="text-sm text-amber-800 dark:text-amber-200">
                              {warning}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* CTA */}
          <div className="text-center">
            <Button 
              size="lg"
              onClick={() => navigate("/upload")}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Analyze Another Teaching
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Results;
