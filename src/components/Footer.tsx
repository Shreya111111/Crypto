const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">Products</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Spot Trading</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Margin Trading</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Futures</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Staking</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Buy Crypto</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Markets</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Trading Fee</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Affiliate</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">User Feedback</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Submit Request</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">API Documentation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-primary rounded" />
            <span className="font-bold">CryptoX</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 CryptoX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
