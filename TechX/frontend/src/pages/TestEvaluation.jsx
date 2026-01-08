import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Brain, Target, Clock, TrendingUp, Sparkles } from "lucide-react";

const TestEvaluation = () => {
  const [transcript, setTranscript] = useState(
    "In the case of like university classes, there are actually textbooks, there are lecture slides, there are course notes, the references are there and there's heaps of them. What's more important is that we are using the time we're spending on note-taking to get the information in our brain, because that's the thing that takes the longest time. And if the information is not in our brain, but it's in our notes, we are then having to waste a lot more time."
  );
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const evaluateTranscript = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/evaluation/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transcript })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Evaluation error:', error);
      alert('Error evaluating transcript: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
            <Brain className="w-8 h-8 text-purple-500" />
            AI Teaching Evaluation Test
          </h1>
          <p className="text-muted-foreground">Test the AI evaluation system directly</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Input Transcript</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Enter teaching transcript to evaluate..."
              className="min-h-[120px]"
            />
            <Button 
              onClick={evaluateTranscript} 
              disabled={loading || !transcript.trim()}
              className="w-full"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Evaluating...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Evaluate Transcript
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <div className="space-y-6">
            {/* Score Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium">Clarity</span>
                  </div>
                  <div className="text-2xl font-bold">{result.clarity}%</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium">Structure</span>
                  </div>
                  <div className="text-2xl font-bold">{result.structure}%</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium">Examples</span>
                  </div>
                  <div className="text-2xl font-bold">{result.examples}%</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-orange-500" />
                    <span className="text-sm font-medium">Pace</span>
                  </div>
                  <div className="text-2xl font-bold">{result.pace}%</div>
                </CardContent>
              </Card>
            </div>

            {/* Overall Score */}
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {result.final_score}%
                  </div>
                  <div className="text-lg font-medium">Overall Score</div>
                </div>
              </CardContent>
            </Card>

            {/* AI Feedback */}
            {result.ai_feedback && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    AI Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">{result.ai_feedback}</p>
                </CardContent>
              </Card>
            )}

            {/* Suggestions */}
            {result.suggestions && result.suggestions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {result.suggestions.map((suggestion, index) => (
                      <Badge key={index} variant="secondary" className="mr-2 mb-2">
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Weak Points */}
            {result.weak_points && result.weak_points.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Areas for Improvement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {result.weak_points.map((point, index) => (
                      <div key={index} className="p-2 bg-red-50 rounded text-red-800">
                        {point}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestEvaluation;
