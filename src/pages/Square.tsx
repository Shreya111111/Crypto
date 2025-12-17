import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Home, Bell, User, TrendingUp, Newspaper, Bookmark, Clock, Grid, Settings, Search, MoreHorizontal, MessageSquare, Repeat2, Share2, Eye, ThumbsUp, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";

interface Post {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  time: string;
  sentiment: "Bullish" | "Bearish" | "Neutral";
  content: string;
  image?: string;
  pnl?: {
    value: string;
    percentage: string;
    period: string;
  };
  stats: {
    views: string;
    likes: number;
    comments: number;
    shares: number;
  };
}

const posts: Post[] = [
  {
    id: "1",
    author: {
      name: "Bit Beacon",
      username: "bitbeacon7",
      avatar: "BB",
      verified: true,
    },
    time: "1h",
    sentiment: "Bullish",
    content: "I'm watching $BTC/USDT closely 📉\nPrice is near $107,065, down 4% in 24h. Market is showing lower highs and lower lows — sellers are in control ⚡\n\nShort Trade Setup:\nEntry: $107,200–$107,800\nTargets: $106,000 | $104,500 | $102,800\nStop-loss: $109,200\n\nPrice keeps failing above $110,000 and breaking down from small rallies. If it drops below $106,500, the next move could be fast toward $104,000 ⚠️",
    pnl: {
      value: "+$34.21",
      percentage: "+1450.42%",
      period: "My 30 Days' PNL",
    },
    stats: {
      views: "3.2k",
      likes: 2,
      comments: 0,
      shares: 0,
    },
  },
  {
    id: "2",
    author: {
      name: "ProfitsPILOT",
      username: "profitspilot",
      avatar: "PP",
      verified: true,
    },
    time: "1h",
    sentiment: "Bearish",
    content: "🚨$100M $ETH SHORT JUST DROPPED — MARKET ON ALERT! 🔥💥\n\nBro... this market just got spicy.\nA whale trader just opened a $100,000,000 short position on ETH using 25x leverage — and the crypto community is going crazy! 😱\n\nThis is NOT a drill. When whales make moves like this, the market listens.",
    stats: {
      views: "5.8k",
      likes: 12,
      comments: 3,
      shares: 1,
    },
  },
  {
    id: "3",
    author: {
      name: "Crypto Sage",
      username: "cryptosage",
      avatar: "CS",
      verified: false,
    },
    time: "2h",
    sentiment: "Neutral",
    content: "Market analysis for today:\n\n📊 BTC consolidating around $107k\n📊 ETH showing strength at $2.4k\n📊 Altcoins mixed signals\n\nKey levels to watch:\n• Support: $105k\n• Resistance: $110k\n\nNFA - Do your own research! 🚀",
    stats: {
      views: "1.4k",
      likes: 8,
      comments: 2,
      shares: 0,
    },
  },
];

const trendingTopics = [
  { tag: "MarketPullback", views: "240.5M", discussions: "319,741" },
  { tag: "RED ALERT: Market Dumps Hard!", views: "209.44M", discussions: "4", alert: true },
  { tag: "Ripple1BXRPReserve", views: "209.44M", discussions: "1,362" },
  { tag: "PowellRemarks", views: "34.5M", discussions: "85,475" },
];

const Square = () => {
  const [activeTab, setActiveTab] = useState("recommended");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <Home className="h-5 w-5" />
            </Link>
            <Link to="/square" className="flex items-center gap-2 font-semibold text-xl">
              <span className="text-primary">BINANCE</span>
              <span className="text-foreground">SQUARE</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Login</Button>
            <Button size="sm" className="bg-primary">Sign Up</Button>
            <Button variant="ghost" size="icon">
              <Grid className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <Card className="p-4">
              <nav className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-3 bg-accent">
                  <Home className="h-5 w-5" />
                  <span>Home</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Bell className="h-5 w-5" />
                  <span>Notification</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <User className="h-5 w-5" />
                  <span>Profile</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <TrendingUp className="h-5 w-5" />
                  <span>Trending Articles</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Newspaper className="h-5 w-5" />
                  <span>News</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Bookmark className="h-5 w-5" />
                  <span>Bookmarked and Liked</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Clock className="h-5 w-5" />
                  <span>History</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Grid className="h-5 w-5" />
                  <span>Creator Center</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Settings className="h-5 w-5" />
                  <span>Settings</span>
                </Button>
              </nav>
            </Card>
          </aside>

          {/* Main Feed */}
          <main className="lg:col-span-6">
            <div className="space-y-4">
              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="recommended" className="flex-1">Recommended</TabsTrigger>
                  <TabsTrigger value="trending" className="flex-1">Trending Articles</TabsTrigger>
                  <TabsTrigger value="news" className="flex-1">News</TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Posts */}
              {posts.map((post) => (
                <Card key={post.id} className="p-6">
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{post.author.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{post.author.name}</span>
                          {post.author.verified && (
                            <Badge variant="secondary" className="h-5 px-1">✓</Badge>
                          )}
                          <span className="text-sm text-muted-foreground">{post.time}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge 
                            variant={post.sentiment === "Bullish" ? "default" : post.sentiment === "Bearish" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {post.sentiment === "Bullish" ? <TrendingUp className="h-3 w-3 mr-1" /> : post.sentiment === "Bearish" ? <TrendingDown className="h-3 w-3 mr-1" /> : null}
                            {post.sentiment}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Follow
                    </Button>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <p className="text-sm whitespace-pre-line">{post.content}</p>
                  </div>

                  {/* PNL Card */}
                  {post.pnl && (
                    <Card className="p-4 mb-4 bg-muted/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">{post.pnl.period}</p>
                          <p className="text-sm text-muted-foreground">2025-09-18–2025-10-17</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-500">{post.pnl.value}</p>
                          <p className="text-sm text-green-500">{post.pnl.percentage}</p>
                        </div>
                      </div>
                    </Card>
                  )}

                  <Separator className="mb-4" />

                  {/* Post Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {post.stats.views}
                      </span>
                      <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                        {post.stats.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                        <MessageSquare className="h-4 w-4" />
                        {post.stats.comments}
                      </button>
                      <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                        <Repeat2 className="h-4 w-4" />
                        {post.stats.shares}
                      </button>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="lg:col-span-3 space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search" className="pl-10" />
            </div>

            {/* Sign Up Card */}
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Latest crypto news & feed from influencers</h3>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <span>⚡</span>
                  <span>Be a part of the latests discussions in crypto</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💬</span>
                  <span>Interact with your favorite creators</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>👍</span>
                  <span>Enjoy content that interests you</span>
                </div>
              </div>
              <div className="space-y-2">
                <Button className="w-full bg-primary">Sign Up</Button>
                <Button variant="outline" className="w-full">Login</Button>
              </div>
            </Card>

            {/* Trending Topics */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <span className="text-2xl">#</span>
                  Trending Topics
                </h3>
              </div>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="hover:bg-accent p-2 rounded-md cursor-pointer transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm"># {topic.tag}</span>
                      {topic.alert && (
                        <Badge variant="destructive" className="text-xs">🚨</Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {topic.views} views · {topic.discussions} Discussing
                    </div>
                  </div>
                ))}
                <Button variant="link" className="text-sm p-0 h-auto">View More</Button>
              </div>
            </Card>

            {/* Fear & Greed Index */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Fear & Greed Index</h3>
                <Button variant="outline" size="sm">Trade Now</Button>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-muted"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeDasharray="282.7"
                      strokeDashoffset="70.7"
                      className="text-orange-500"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-3xl font-bold">75</span>
                    <span className="text-xs text-muted-foreground">Greed</span>
                  </div>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Square;
