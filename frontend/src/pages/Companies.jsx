import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Building2,
  Users,
  DollarSign,
  Briefcase,
  Globe,
  MapPin,
  Trash2,
  Edit,
  Eye,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  fetchCompanies,
  fetchCompanyStats,
  fetchIndustries,
  deleteCompany,
  setFilters,
  clearFilters,
} from '../store/slices/companiesSlice';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import CompanyModal from '../components/companies/CompanyModal';
import CompanyDetail from '../components/companies/CompanyDetail';

const statusColors = {
  lead: 'bg-amber-100 text-amber-700',
  prospect: 'bg-blue-100 text-blue-700',
  customer: 'bg-green-100 text-green-700',
  inactive: 'bg-slate-100 text-slate-600',
};

const statusLabels = {
  lead: 'Lead',
  prospect: 'Prospect',
  customer: 'Customer',
  inactive: 'Inactive',
};

const typeColors = {
  smb: 'bg-purple-100 text-purple-700',
  'mid-market': 'bg-indigo-100 text-indigo-700',
  enterprise: 'bg-orange-100 text-orange-700',
};

const typeLabels = {
  smb: 'SMB',
  'mid-market': 'Mid-Market',
  enterprise: 'Enterprise',
};

const Companies = () => {
  const dispatch = useDispatch();
  const { companies, stats, industries, isLoading, filters } = useSelector((state) => state.companies);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [viewingCompany, setViewingCompany] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  useEffect(() => {
    dispatch(fetchCompanies(filters));
    dispatch(fetchCompanyStats());
    dispatch(fetchIndustries());
  }, [dispatch, filters]);

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleStatusFilter = (status) => {
    dispatch(setFilters({ status: status === filters.status ? '' : status }));
  };

  const handleIndustryFilter = (industry) => {
    dispatch(setFilters({ industry: industry === filters.industry ? '' : industry }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
    setDropdownOpen(null);
  };

  const handleView = (company) => {
    setViewingCompany(company);
    setDropdownOpen(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      await dispatch(deleteCompany(id));
    }
    setDropdownOpen(null);
  };

  const handleAddNew = () => {
    setSelectedCompany(null);
    setIsModalOpen(true);
  };

  const formatCurrency = (value) => {
    if (!value) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Companies</h1>
          <p className="text-text-secondary mt-1">Manage your accounts and organizations</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Company
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Total Companies</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Customers</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.customers}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Prospects</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.prospects}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Total Revenue</p>
          <p className="text-2xl font-bold text-primary mt-1">{formatCurrency(stats.totalRevenue)}</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search companies..."
            value={filters.search}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm
                       placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-text-secondary" />
          {/* Status filters */}
          {['lead', 'prospect', 'customer'].map((status) => (
            <button
              key={status}
              onClick={() => handleStatusFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                ${filters.status === status 
                  ? statusColors[status] 
                  : 'bg-slate-100 text-text-secondary hover:bg-slate-200'
                }`}
            >
              {statusLabels[status]}
            </button>
          ))}
          {/* Industry filter */}
          <select
            value={filters.industry}
            onChange={(e) => handleIndustryFilter(e.target.value)}
            className="px-3 py-1.5 bg-white border border-border rounded-full text-xs font-medium
                       text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          >
            <option value="">All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
          {(filters.status || filters.industry || filters.search) && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-primary hover:text-primary-hover font-medium px-2"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Companies Grid/List */}
      {isLoading ? (
        <div className="text-center py-12 text-text-secondary">Loading companies...</div>
      ) : companies.length === 0 ? (
        <div className="text-center py-12 text-text-secondary">
          No companies found. Add your first company to get started.
        </div>
      ) : viewMode === 'grid' ? (
        // Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {companies.map((company) => (
            <motion.div
              key={company._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              className="bg-white rounded-xl border border-border p-5 hover:shadow-card transition-all cursor-pointer"
              onClick={() => handleView(company)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex items-center gap-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[company.status]}`}>
                    {statusLabels[company.status]}
                  </span>
                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setDropdownOpen(dropdownOpen === company._id ? null : company._id)}
                      className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen === company._id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-modal border border-border py-1 z-10"
                        >
                          <button
                            onClick={() => handleView(company)}
                            className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-slate-50 flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </button>
                          <button
                            onClick={() => handleEdit(company)}
                            className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-slate-50 flex items-center gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(company._id)}
                            className="w-full px-4 py-2 text-left text-sm text-danger hover:bg-red-50 flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
              
              <h3 className="font-semibold text-text-primary text-lg mb-1">{company.name}</h3>
              <p className="text-sm text-text-secondary mb-3">{company.industry}</p>
              
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeColors[company.type]}`}>
                  {typeLabels[company.type]}
                </span>
                <span className="text-xs text-text-secondary">{company.size} employees</span>
              </div>
              
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                <div className="text-center">
                  <p className="text-lg font-semibold text-text-primary">{company.contactsCount}</p>
                  <p className="text-xs text-text-secondary">Contacts</p>
                </div>
                <div className="text-center border-x border-border">
                  <p className="text-lg font-semibold text-text-primary">{company.dealsCount}</p>
                  <p className="text-xs text-text-secondary">Deals</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-primary">{formatCurrency(company.dealsValue)}</p>
                  <p className="text-xs text-text-secondary">Value</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        // List View
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Company
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Industry
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Contacts
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Deals Value
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {companies.map((company) => (
                  <motion.tr
                    key={company._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{company.name}</p>
                          <p className="text-sm text-text-secondary">{company.domain}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-secondary">{company.industry}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[company.status]}`}>
                        {statusLabels[company.status]}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-text-secondary">
                        <Users className="w-4 h-4" />
                        {company.contactsCount}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-text-primary">
                      {formatCurrency(company.dealsValue)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleView(company)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(company)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setDropdownOpen(dropdownOpen === company._id ? null : company._id)}
                            className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded transition-colors"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                          <AnimatePresence>
                            {dropdownOpen === company._id && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-modal border border-border py-1 z-10"
                              >
                                <button
                                  onClick={() => handleDelete(company._id)}
                                  className="w-full px-4 py-2 text-left text-sm text-danger hover:bg-red-50 flex items-center gap-2"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Company Modal */}
      <CompanyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        company={selectedCompany}
        industries={industries}
      />

      {/* Company Detail View */}
      <CompanyDetail
        isOpen={!!viewingCompany}
        onClose={() => setViewingCompany(null)}
        company={viewingCompany}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default Companies;
