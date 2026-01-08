import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, Menu, X, Search, User } from "lucide-react";
import { useState } from "react";

const Navbar = ({ isAuthenticated = false, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const isHomePage = location.pathname === "/";
  const isDashboardPage = location.pathname === "/dashboard";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-foreground">ClearTeach AI</span>
          </Link>

          {/* Search Bar - Desktop - Hidden on Home Page */}
          {!isHomePage && (
            <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search analyses, content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 h-10 bg-secondary/50 border-border/50 focus:bg-background transition-colors"
                />
              </div>
            </div>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {!isHomePage && (
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
            )}
            
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                {isDashboardPage && (
                  <Button size="sm" className="gradient-primary border-0" onClick={() => navigate("/upload")}>
                    Analyze
                  </Button>
                )}
                <Link 
                  to="/profile" 
                  className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  <User className="w-4 h-4 text-primary-foreground" />
                </Link>
                <Button variant="outline" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate("/login")}>
                  Login
                </Button>
                <Button className="gradient-primary border-0" onClick={() => navigate("/signup")}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {/* Mobile Search - Hidden on Home Page */}
              {!isHomePage && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search analyses, content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 h-10 bg-secondary/50 border-border/50"
                  />
                </div>
              )}
              
              {!isHomePage && (
                <Link 
                  to="/" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              )}
              
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/dashboard" 
                    className="text-muted-foreground hover:text-foreground transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  {isDashboardPage && (
                    <Button onClick={() => { navigate("/upload"); setMobileMenuOpen(false); }}>
                      Analyze
                    </Button>
                  )}
                  <Link 
                    to="/profile" 
                    className="text-muted-foreground hover:text-foreground transition-colors py-2 flex items-center gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User className="w-4 h-4" />
                    Profile & Settings
                  </Link>
                  <Button variant="outline" onClick={() => { onLogout?.(); setMobileMenuOpen(false); }}>
                    Logout
                  </Button>
                </>
              ) : (
                <div className="flex flex-col gap-3 pt-2">
                  <Button variant="ghost" onClick={() => { navigate("/login"); setMobileMenuOpen(false); }}>
                    Login
                  </Button>
                  <Button className="gradient-primary border-0" onClick={() => { navigate("/signup"); setMobileMenuOpen(false); }}>
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
