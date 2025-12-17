import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function KYCStatusBanner() {
  const { user } = useAuth();
  const [kycStatus, setKycStatus] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const fetchKYCStatus = async () => {
      try {
        const { data, error } = await supabase
          .from('customers')
          .select('kyc_status')
          .eq('id', user.id)
          .single();

        if (error) {
          console.error('Error fetching KYC status:', error);
          setLoading(false);
          return;
        }

        setKycStatus(data.kyc_status);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchKYCStatus();
  }, [user?.id]);

  if (loading || kycStatus !== 'approved') {
    return null;
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
      <CheckCircle className="w-6 h-6 text-green-500" />
      <div>
        <h3 className="text-green-800 font-semibold">KYC Approved</h3>
        <p className="text-green-700 text-sm">Your KYC verification has been approved. You now have full access to all features!</p>
      </div>
    </div>
  );
}
