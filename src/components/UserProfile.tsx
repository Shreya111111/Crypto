import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Shield, Mail, Calendar } from 'lucide-react';

export const UserProfile = () => {
  const { user } = useAuth();

  const getKycBadge = (status: string) => {
    if (status === "approved")
      return (
        <Badge className="bg-green-600 text-white">
          <Shield className="h-3 w-3 mr-1" /> Verified
        </Badge>
      );
    if (status === "pending")
      return (
        <Badge className="bg-yellow-500 text-black">
          <Shield className="h-3 w-3 mr-1" /> Pending
        </Badge>
      );
    if (status === "rejected")
      return (
        <Badge className="bg-red-600 text-white">
          <Shield className="h-3 w-3 mr-1" /> Rejected
        </Badge>
      );
    return (
      <Badge className="bg-gray-600 text-white">
        <Shield className="h-3 w-3 mr-1" /> Not Submitted
      </Badge>
    );
  };

  return (
    <Card className="bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <User className="h-5 w-5" />
          User Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-xl">
            {user?.email?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">
              {user?.email?.split("@")[0] || "User"}
            </h3>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-gray-300">{user?.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-300">Member since Jan 2024</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
          <div className="space-y-1">
            <p className="text-sm text-gray-400">Account Level</p>
            {getKycBadge(user?.kyc_status)}
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-400">Security</p>
            <Badge variant="secondary" className="bg-green-600 text-white">
              <Shield className="h-3 w-3 mr-1" /> High
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
