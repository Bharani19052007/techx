import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "../components/Navbar";
import { BarChart3, TrendingUp, FileText, Clock, Plus, ChevronRight, AlertTriangle, Target, Zap } from "lucide-react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { dashboardAPI } from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await dashboardAPI.getStats();
        setStats(data); // API returns stats directly, not data.stats
        setRecentAnalyses(data.recentActivity || []); // Use recentActivity from API
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={logout} />
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.email || 'User'}</h1>
          <p className="text-muted-foreground mb-4">Here's your teaching analysis dashboard</p>
          <Button onClick={() => navigate("/upload")} className="gradient-primary border-0">
            <Plus className="w-4 h-4 mr-2" />
            Analyze New Content
          </Button>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <FileText className={`w-8 h-8 text-blue-500`} />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Analyses</p>
                  <p className="text-2xl font-bold">{stats.totalAnalyses || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <TrendingUp className={`w-8 h-8 text-green-500`} />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average Score</p>
                  <p className="text-2xl font-bold">{stats.averageScore ? `${stats.averageScore}%` : 'N/A'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <Target className={`w-8 h-8 text-purple-500`} />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold">{stats.completedAnalyses || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <Clock className={`w-8 h-8 text-amber-500`} />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processing</p>
                  <p className="text-2xl font-bold">{stats.processingAnalyses || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Analyses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Analyses
                <Button size="sm" onClick={() => navigate("/upload")}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Analysis
                </Button>
              </CardTitle>
              <CardDescription>
                Your latest teaching content analyses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAnalyses.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No analyses yet. Upload your first video to get started!
                  </div>
                ) : (
                  recentAnalyses.map((analysis) => (
                    <div key={analysis.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{analysis.title}</h4>
                          <p className="text-sm text-muted-foreground">{analysis.date}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {analysis.score && (
                            <span className={`text-sm font-medium px-2 py-1 rounded ${
                              analysis.score >= 80 ? 'bg-green-100 text-green-800' :
                              analysis.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {analysis.score}%
                            </span>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate(`/results/${analysis.id}`)}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {analysis.clarity && analysis.engagement && analysis.pace && (
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center">
                            <div className="font-medium text-blue-600">{analysis.clarity}%</div>
                            <div className="text-muted-foreground">Clarity</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-green-600">{analysis.engagement}%</div>
                            <div className="text-muted-foreground">Engagement</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-amber-600">{analysis.pace}%</div>
                            <div className="text-muted-foreground">Pace</div>
                          </div>
                        </div>
                      )}
                      
                      {analysis.warnings && analysis.warnings.length > 0 && (
                        <div className="flex items-center space-x-2 text-xs text-amber-600">
                          <AlertTriangle className="w-3 h-3" />
                          <span>{analysis.warnings.length} warning(s)</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Performance Overview
              </CardTitle>
              <CardDescription>
                Your teaching effectiveness trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Clarity Score</span>
                    <span className="font-bold text-blue-600">{stats.performanceMetrics?.clarity || 0}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${stats.performanceMetrics?.clarity || 0}%` }} 
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Engagement</span>
                    <span className="font-bold text-green-600">{stats.performanceMetrics?.engagement || 0}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${stats.performanceMetrics?.engagement || 0}%` }} 
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Pace</span>
                    <span className="font-bold text-amber-600">{stats.performanceMetrics?.pace || 0}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div 
                      className="bg-amber-500 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${stats.performanceMetrics?.pace || 0}%` }} 
                    />
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Performance</span>
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      <span className="font-bold text-lg">
                        {stats.averageScore ? `${stats.averageScore}%` : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
