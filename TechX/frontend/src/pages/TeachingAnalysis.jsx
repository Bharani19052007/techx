import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Clock, Users, AlertTriangle, TrendingUp, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";

// Mock Data
const teachingScores = [
  { label: "Clarity", score: 87, icon: Lightbulb, color: "text-blue-500" },
  { label: "Pace", score: 72, icon: Clock, color: "text-amber-500" },
  { label: "Engagement", score: 91, icon: Users, color: "text-emerald-500" },
];

const confusionPoints = [
  { timestamp: "2:34", explanation: "Technical jargon introduced without definition" },
  { timestamp: "5:12", explanation: "Rapid transition between concepts" },
  { timestamp: "8:45", explanation: "Complex diagram shown too briefly" },
  { timestamp: "12:03", explanation: "Assumed prior knowledge of recursion" },
];

const comparisonData = {
  original: "Recursion is when a function calls itself. It uses a base case to stop. The stack grows with each call until the base case is reached, then it unwinds.",
  improved: "Think of recursion like Russian nesting dolls 🪆 — each doll opens to reveal a smaller one inside, until you reach the tiniest doll (the base case). A recursive function works the same way: it calls itself with a simpler version of the problem, until it reaches a case simple enough to solve directly. Then, like closing the dolls back up, each answer builds on the previous one.",
};

const ScoreCard = ({ label, score, icon: Icon, color }) => (
  <Card className="flex-1 min-w-[200px]">
    <CardContent className="pt-6">
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`w-8 h-8 ${color}`} />
        <span className="text-xl font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="text-6xl font-bold text-foreground">{score}</div>
      <div className="text-sm text-muted-foreground mt-2">out of 100</div>
    </CardContent>
  </Card>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} />
      
      <div className="max-w-6xl mx-auto p-8 pt-24 sm:pt-28 space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            AI Teaching Simulator
          </h1>
          <p className="text-xl text-muted-foreground">Results Dashboard</p>
        </div>

        {/* Section 1: Teaching Scores */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            Teaching Scores
          </h2>
          <div className="flex flex-wrap gap-4">
            {teachingScores.map((item) => (
              <ScoreCard key={item.label} {...item} />
            ))}
          </div>
        </section>

        {/* Section 2: Confusion Points */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            Confusion Points
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {confusionPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <Badge variant="secondary" className="text-lg px-3 py-1 font-mono">
                      {point.timestamp}
                    </Badge>
                    <p className="text-lg text-foreground">{point.explanation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 3: Before vs After */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-500" />
            Before vs After Comparison
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-destructive/30">
              <CardHeader>
                <CardTitle className="text-lg text-muted-foreground">Original Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-foreground">{comparisonData.original}</p>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-600">AI-Improved Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-foreground">{comparisonData.improved}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section 4: Charts Placeholder */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            Trends & Analytics
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="h-64 bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                  <p className="text-xl text-muted-foreground">Chart Visualization Area</p>
                  <p className="text-sm text-muted-foreground/70 mt-2">
                    Student engagement over time, confusion heatmaps, etc.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Index;
