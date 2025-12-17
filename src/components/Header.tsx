import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { LoginDialog } from '@/components/LoginDialog';

import SignupDialog from "./SignupDialog";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [signupDialogOpen, setSignupDialogOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Buy Crypto", path: "/buy-crypto" },
    { name: "Markets", path: "/markets" },
    { name: "Trade", path: "/trade" },
    { name: "Futures", path: "/futures" },
    { name: "Earn", path: "/earn" },
    { name: "Square", path: "/square" },
    { name: "More", path: "/more" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-500/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/crypture.png" alt="CryptureX Logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-yellow-400">CryptureX</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-yellow-400"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-gray-300">Welcome, {user.email}</span>
                <Button
                  variant="ghost"
                  className="text-gray-300 hover:text-yellow-400"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="hidden md:inline-flex text-gray-300 hover:text-yellow-400"
                  onClick={() => setLoginDialogOpen(true)}
                >
                  Log In
                </Button>
                <Button
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold"
                  onClick={() => setSignupDialogOpen(true)}
                >
                  Sign Up
                </Button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-yellow-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-black border-t border-yellow-500/20 rounded-lg shadow-lg p-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-yellow-400"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-3 pt-3 border-t border-yellow-500/20">
              {user ? (
                <>
                  <span className="flex-1 text-gray-300">Welcome, {user.email}</span>
                  <Button
                    variant="ghost"
                    className="flex-1 text-gray-300 hover:text-yellow-400"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    className="flex-1 text-gray-300 hover:text-yellow-400"
                    onClick={() => setLoginDialogOpen(true)}
                  >
                    Log In
                  </Button>
                  <Button
                    className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold"
                    onClick={() => setSignupDialogOpen(true)}
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Dialogs */}
      <LoginDialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen} />
      <SignupDialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen} />
    </header>
  );
};

export default Header;
