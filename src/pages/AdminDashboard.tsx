


import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { adminService } from '@/lib/adminService';
import { portfolioService } from '@/lib/portfolioService';
import { toast } from 'sonner';
import type { Customer, Withdrawal } from '@/lib/supabase';
import { EditBalanceModal } from '@/components/EditBalanceModal';
import { ManagePortfolioModal } from '@/components/ManagePortfolioModal';
import { Search, DollarSign, TrendingUp, Users, PieChart } from 'lucide-react';



export default function AdminDashboard() {
  const navigate = useNavigate();
  const { admin, logout, isLoading } = useAdminAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [kycRequests, setKycRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal states
  const [editBalanceModal, setEditBalanceModal] = useState(false);
  const [managePortfolioModal, setManagePortfolioModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  

  const [stats, setStats] = useState({
    totalCustomers: 0,
    pendingWithdrawals: 0,
    pendingKYC: 0,
    totalBalance: 0,
  });

  // Portfolio management state
  const [portfolioData, setPortfolioData] = useState<any[]>([]);
  const [loadingPortfolios, setLoadingPortfolios] = useState(false);
  const [selectedTab, setSelectedTab] = useState('customers');

  useEffect(() => {
    if (isLoading) {
      return; // Still loading authentication state
    }
    
    if (!admin) {
      navigate('/admin/login');
      return;
    }
    
    fetchDashboardData();
  }, [admin, navigate, isLoading]);



  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all data including portfolio data
      const [customersData, withdrawalsData, kycData, statsData, portfolioSummaryData] = await Promise.all([
        adminService.getAllCustomers(),
        adminService.getPendingWithdrawals(),
        adminService.getKYCRequests(),
        adminService.getDashboardStats(),
        portfolioService.getCustomerPortfolioSummary(),
      ]);


      setCustomers(customersData || []);
      setFilteredCustomers(customersData || []);
      setWithdrawals(withdrawalsData || []);
      setKycRequests(kycData || []);
      setStats(statsData || {
        totalCustomers: 0,
        pendingWithdrawals: 0,
        pendingKYC: 0,
        totalBalance: 0,
      });
      setPortfolioData(portfolioSummaryData || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const loadPortfolioData = async () => {
    try {
      setLoadingPortfolios(true);
      const portfolioSummaryData = await portfolioService.getCustomerPortfolioSummary();
      setPortfolioData(portfolioSummaryData);
    } catch (error) {
      console.error('Error loading portfolio data:', error);
      toast.error('Failed to load portfolio data');
    } finally {
      setLoadingPortfolios(false);
    }
  };


  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };


  // Modal handlers
  const openEditBalanceModal = (customer: Customer) => {
    setSelectedCustomer(customer);
    setEditBalanceModal(true);
  };

  const openManagePortfolioModal = (customer: Customer) => {
    setSelectedCustomer(customer);
    setManagePortfolioModal(true);
  };

  const handleDataRefresh = () => {
    fetchDashboardData();
  };

  const handleApproveKYC = async (customerId: string) => {
    try {
      await adminService.updateCustomerKYCStatus(customerId, 'approved');
      toast.success('KYC approved successfully');
      fetchDashboardData();
    } catch (error) {
      console.error('Error approving KYC:', error);
      toast.error('Failed to approve KYC');
    }
  };

  const handleRejectKYC = async (customerId: string) => {
    try {
      await adminService.updateCustomerKYCStatus(customerId, 'rejected');
      toast.success('KYC rejected');
      fetchDashboardData();
    } catch (error) {
      console.error('Error rejecting KYC:', error);
      toast.error('Failed to reject KYC');
    }
  };

  const handleApproveWithdrawal = async (id: string) => {
    try {
      await adminService.updateWithdrawalStatus(id, 'approved');
      toast.success('Withdrawal approved');
      fetchDashboardData();
    } catch (error) {
      console.error('Error approving withdrawal:', error);
      toast.error('Failed to approve withdrawal');
    }
  };

  const handleRejectWithdrawal = async (id: string) => {
    try {
      await adminService.updateWithdrawalStatus(id, 'rejected');
      toast.success('Withdrawal rejected');
      fetchDashboardData();
    } catch (error) {
      console.error('Error rejecting withdrawal:', error);
      toast.error('Failed to reject withdrawal');
    }
  };


  if (loading || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-red-800 mb-2">Error Loading Dashboard</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={fetchDashboardData} variant="default">
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Customers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCustomers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Pending Withdrawals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pendingWithdrawals}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Pending KYC
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pendingKYC}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${stats.totalBalance.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>


        {/* Main Dashboard Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="portfolios">Portfolios</TabsTrigger>
            <TabsTrigger value="pending">Pending Actions</TabsTrigger>
          </TabsList>

          {/* Customers Tab */}
          <TabsContent value="customers" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>All Customers</CardTitle>
              </CardHeader>
              <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>KYC Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.slice(0, 10).map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>{customer.name || 'N/A'}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.mobile || 'N/A'}</TableCell>
                    <TableCell>${customer.balance?.toLocaleString() || '0'}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          customer.kyc_status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : customer.kyc_status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {customer.kyc_status || 'not_started'}
                      </span>
                    </TableCell>
                    <TableCell>
                      {new Date(customer.created_at).toLocaleDateString()}
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col gap-2">
                        {/* Balance and Portfolio Actions */}
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openEditBalanceModal(customer)}
                          >
                            <DollarSign className="w-4 h-4 mr-1" />
                            Edit Balance
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openManagePortfolioModal(customer)}
                          >
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Manage Portfolio
                          </Button>
                        </div>
                        
                        {/* KYC Actions */}
                        {customer.kyc_status === 'pending' && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleApproveKYC(customer.id)}                         >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleRejectKYC(customer.id)}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolios Tab */}
          <TabsContent value="portfolios" className="mt-6">
            <div className="space-y-6">
              {/* Portfolio Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">Total Portfolio Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${portfolioData.reduce((sum, customer) => sum + (customer.total_portfolio_value || 0), 0).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">Customers with Portfolios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {portfolioData.filter(c => c.portfolio_count > 0).length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-600">Total Assets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {portfolioData.reduce((sum, customer) => sum + (customer.portfolio_count || 0), 0)}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Portfolios Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Portfolio Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  {loadingPortfolios ? (
                    <div className="text-center py-8">Loading portfolio data...</div>
                  ) : portfolioData.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No portfolio data available.
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Portfolio Value</TableHead>
                          <TableHead>Asset Count</TableHead>
                          <TableHead>Cash Balance</TableHead>
                          <TableHead>Total Worth</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {portfolioData.map((customer) => (
                          <TableRow key={customer.id}>
                            <TableCell className="font-medium">{customer.name || 'N/A'}</TableCell>
                            <TableCell>{customer.email}</TableCell>
                            <TableCell>${(customer.total_portfolio_value || 0).toLocaleString()}</TableCell>
                            <TableCell>{customer.portfolio_count || 0}</TableCell>
                            <TableCell>${(customer.balance || 0).toLocaleString()}</TableCell>
                            <TableCell className="font-semibold">
                              ${((customer.total_portfolio_value || 0) + (customer.balance || 0)).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  // Find the full customer object and open portfolio modal
                                  const fullCustomer = customers.find(c => c.id === customer.id);
                                  if (fullCustomer) {
                                    openManagePortfolioModal(fullCustomer);
                                  }
                                }}
                              >
                                <PieChart className="w-4 h-4 mr-1" />
                                View Portfolio
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Pending Actions Tab */}
          <TabsContent value="pending" className="mt-6">
            <div className="space-y-6">
              {/* Pending Withdrawals */}
              {withdrawals.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Withdrawals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {withdrawals.map((withdrawal) => (
                          <TableRow key={withdrawal.id}>
                            <TableCell>{withdrawal.customers?.name || 'N/A'}</TableCell>
                            <TableCell>{withdrawal.customers?.email || 'N/A'}</TableCell>
                            <TableCell>${withdrawal.amount?.toLocaleString()}</TableCell>
                            <TableCell className="capitalize">{withdrawal.method}</TableCell>
                            <TableCell>
                              {new Date(withdrawal.created_at).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="default"
                                  onClick={() => handleApproveWithdrawal(withdrawal.id)}
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleRejectWithdrawal(withdrawal.id)}
                                >
                                  Reject
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              )}

              {/* KYC Requests */}
              {kycRequests.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>KYC Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Submitted</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {kycRequests.slice(0, 10).map((request) => (
                          <TableRow key={request.id}>
                            <TableCell>{request.customers?.name || 'N/A'}</TableCell>
                            <TableCell>{request.customers?.email || 'N/A'}</TableCell>
                            <TableCell>
                              <span
                                className={`px-2 py-1 rounded text-xs ${
                                  request.status === 'approved'
                                    ? 'bg-green-100 text-green-800'
                                    : request.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {request.status}
                              </span>
                            </TableCell>
                            <TableCell>
                              {new Date(request.created_at).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              {request.status === 'pending' && (
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="default"
                                    onClick={() => adminService.updateKYCRequest(request.id, 'approved').then(fetchDashboardData)}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => adminService.updateKYCRequest(request.id, 'rejected').then(fetchDashboardData)}
                                  >
                                    Reject
                                  </Button>
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              )}

              {/* No pending items message */}
              {withdrawals.length === 0 && kycRequests.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <div className="text-gray-500">
                      <h3 className="text-lg font-medium mb-2">No Pending Actions</h3>
                      <p>All withdrawal requests and KYC verifications are up to date.</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Modals */}
        <EditBalanceModal
          customer={selectedCustomer}
          open={editBalanceModal}
          onOpenChange={setEditBalanceModal}
          onBalanceUpdated={handleDataRefresh}
        />
        
        <ManagePortfolioModal
          customer={selectedCustomer}
          open={managePortfolioModal}
          onOpenChange={setManagePortfolioModal}
          onPortfolioUpdated={handleDataRefresh}
        />
      </div>
    </div>
  );
}
