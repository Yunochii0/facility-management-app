import React, { useState, useEffect } from 'react';
import { requestService } from '../services/requestService';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Input } from '../components/ui/input';
import { 
  Filter, 
  Eye, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Download,
  Search,
  User,
  Settings,
  LogOut
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FacilityRequest, RequestStatus, Priority } from '../types';
import { useAuth } from '../contexts/AuthContext';
import RequestDetailsModal from '../components/RequestDetailsModal';

const AdminDashboard: React.FC = () => {
  const { signOut } = useAuth();
  const [requests, setRequests] = useState<FacilityRequest[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<FacilityRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<FacilityRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadRequests();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [requests, statusFilter, priorityFilter, searchTerm]);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const allRequests = await requestService.getAllRequests();
      setRequests(allRequests);
    } catch (error) {
      console.error('Error loading requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterRequests = () => {
    let filtered = requests;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(req => req.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(req => req.priority === priorityFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(req => 
        req.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.issueCategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredRequests(filtered);
  };

  const updateRequestStatus = async (requestId: string, status: RequestStatus) => {
    try {
      await requestService.updateRequestStatus(requestId, status);
      await loadRequests(); // Reload requests
    } catch (error) {
      console.error('Error updating request status:', error);
    }
  };

  const updateRequestPriority = async (requestId: string, priority: Priority) => {
    try {
      await requestService.updateRequestPriority(requestId, priority);
      await loadRequests(); // Reload requests
    } catch (error) {
      console.error('Error updating request priority:', error);
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ['ID', 'Name', 'Department', 'Room', 'Category', 'Status', 'Priority', 'Created', 'Updated'].join(','),
      ...filteredRequests.map(req => [
        req.id,
        req.fullName,
        req.department,
        req.room,
        req.issueCategory,
        req.status,
        req.priority,
        req.createdAt.toISOString(),
        req.updatedAt.toISOString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `facility-requests-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleViewRequest = (request: FacilityRequest) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRequest(null);
  };


  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 sm:py-6">
            {/* Mobile Header */}
            <div className="block sm:hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-sm text-gray-600">Manage requests</p>
                </div>
                <Button variant="outline" onClick={signOut} size="sm">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/settings">
                  <Button variant="outline" size="sm" className="w-full">
                    <Settings className="h-4 w-4 mr-1" />
                    <span className="text-xs">Settings</span>
                  </Button>
                </Link>
                <Button onClick={exportToCSV} variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-1" />
                  <span className="text-xs">Export</span>
                </Button>
                <Link to="/reports" className="col-span-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <span className="text-xs">View Reports</span>
                  </Button>
                </Link>
              </div>
            </div>

            {/* Desktop Header */}
            <div className="hidden sm:flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="mt-1 text-gray-600">
                  Manage all facility requests
                </p>
              </div>
              <div className="flex space-x-3">
                <Link to="/settings">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Button>
                </Link>
                <Button variant="outline" onClick={signOut} className="flex items-center space-x-2">
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </Button>
                <Button onClick={exportToCSV} variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export CSV</span>
                </Button>
                <Link to="/reports">
                  <Button variant="outline">View Reports</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center">
                <div className="p-1 sm:p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-4 w-4 sm:h-6 sm:w-6 text-yellow-600" />
                </div>
                <div className="ml-2 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {requests.filter(r => r.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center">
                <div className="p-1 sm:p-2 bg-blue-100 rounded-lg">
                  <AlertCircle className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600" />
                </div>
                <div className="ml-2 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {requests.filter(r => r.status === 'in_progress').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center">
                <div className="p-1 sm:p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
                </div>
                <div className="ml-2 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {requests.filter(r => r.status === 'completed').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center">
                <div className="p-1 sm:p-2 bg-gray-100 rounded-lg">
                  <User className="h-4 w-4 sm:h-6 sm:w-6 text-gray-600" />
                </div>
                <div className="ml-2 sm:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Total</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">{requests.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-4 sm:mb-6">
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 text-sm"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as RequestStatus | 'all')}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={(value) => setPriorityFilter(value as Priority | 'all')}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={loadRequests} variant="outline" className="flex items-center justify-center space-x-2 text-sm">
                  <Filter className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">All Requests ({filteredRequests.length})</CardTitle>
            <CardDescription className="text-sm">
              Manage and update facility requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredRequests.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <User className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No requests found</h3>
                <p className="text-sm text-gray-600">
                  {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
                    ? "No requests match your current filters."
                    : "No requests have been submitted yet."
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {filteredRequests.map((request) => (
                  <div key={request.id} className="border rounded-lg p-3 sm:p-4 bg-white hover:bg-gray-50 transition-colors">
                    {/* Mobile Layout */}
                    <div className="block sm:hidden">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 text-sm">{request.fullName}</h3>
                          <p className="text-xs text-gray-500">{request.department} • {request.room}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewRequest(request)}
                          className="ml-2"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {request.issueCategory} - {request.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Select
                            value={request.status}
                            onValueChange={(value) => updateRequestStatus(request.id, value as RequestStatus)}
                          >
                            <SelectTrigger className="w-24 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="in_progress">In Progress</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                          <Select
                            value={request.priority}
                            onValueChange={(value) => updateRequestPriority(request.id, value as Priority)}
                          >
                            <SelectTrigger className="w-20 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="normal">Normal</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <span className="text-xs text-gray-500">{formatDate(request.createdAt)}</span>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:block">
                      <div className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-4">
                          <div className="text-sm font-medium text-gray-900">
                            {request.fullName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {request.department} • {request.room}
                          </div>
                          <div className="text-sm text-gray-500 truncate">
                            {request.issueCategory} - {request.description}
                          </div>
                        </div>
                        <div className="col-span-2">
                          <Select
                            value={request.status}
                            onValueChange={(value) => updateRequestStatus(request.id, value as RequestStatus)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="in_progress">In Progress</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="col-span-2">
                          <Select
                            value={request.priority}
                            onValueChange={(value) => updateRequestPriority(request.id, value as Priority)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="normal">Normal</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="col-span-2 text-sm text-gray-500">
                          {formatDate(request.createdAt)}
                        </div>
                        <div className="col-span-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewRequest(request)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Request Details Modal */}
      <RequestDetailsModal
        request={selectedRequest}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default AdminDashboard;
