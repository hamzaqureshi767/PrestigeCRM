import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Building2,
  Tag,
  User,
  Trash2,
  Edit,
  Eye,
} from 'lucide-react';
import {
  fetchContacts,
  fetchContactStats,
  deleteContact,
  setFilters,
  clearFilters,
} from '../store/slices/contactsSlice';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import ContactModal from '../components/contacts/ContactModal';
import ContactDetail from '../components/contacts/ContactDetail';

const statusColors = {
  lead: 'bg-amber-100 text-amber-700',
  customer: 'bg-green-100 text-green-700',
  inactive: 'bg-slate-100 text-slate-600',
  active: 'bg-blue-100 text-blue-700',
  churned: 'bg-red-100 text-red-700',
};

const statusLabels = {
  lead: 'Lead',
  customer: 'Customer',
  inactive: 'Inactive',
  active: 'Active',
  churned: 'Churned',
};

const Contacts = () => {
  const dispatch = useDispatch();
  const { contacts, stats, isLoading, filters } = useSelector((state) => state.contacts);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [viewingContact, setViewingContact] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  useEffect(() => {
    dispatch(fetchContacts(filters));
    dispatch(fetchContactStats());
  }, [dispatch, filters]);

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleStatusFilter = (status) => {
    dispatch(setFilters({ status: status === filters.status ? '' : status }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const handleEdit = (contact) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
    setDropdownOpen(null);
  };

  const handleView = (contact) => {
    setViewingContact(contact);
    setDropdownOpen(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      await dispatch(deleteContact(id));
    }
    setDropdownOpen(null);
  };

  const handleAddNew = () => {
    setSelectedContact(null);
    setIsModalOpen(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Contacts</h1>
          <p className="text-text-secondary mt-1">Manage your contacts and leads</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Contact
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Total Contacts</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Leads</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{stats.leads}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Customers</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.customers}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary">Inactive</p>
          <p className="text-2xl font-bold text-slate-500 mt-1">{stats.inactive}</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={filters.search}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm
                       placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <div className="flex gap-2">
            {['lead', 'customer', 'inactive'].map((status) => (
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
            {(filters.status || filters.search) && (
              <button
                onClick={handleClearFilters}
                className="text-xs text-primary hover:text-primary-hover font-medium px-2"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Contacts Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Contact
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Company
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Tags
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Last Contacted
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-text-secondary">
                    Loading contacts...
                  </td>
                </tr>
              ) : contacts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-text-secondary">
                    No contacts found. Add your first contact to get started.
                  </td>
                </tr>
              ) : (
                contacts.map((contact) => (
                  <motion.tr
                    key={contact._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">
                            {contact.firstName} {contact.lastName}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-text-secondary">
                            <Mail className="w-3 h-3" />
                            {contact.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Building2 className="w-4 h-4" />
                        {contact.companyName || '-'}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[contact.status]}`}>
                        {statusLabels[contact.status]}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {contact.tags?.slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                        {contact.tags?.length > 2 && (
                          <span className="text-xs text-text-secondary">+{contact.tags.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">
                      {formatDate(contact.lastContactedAt)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleView(contact)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(contact)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setDropdownOpen(dropdownOpen === contact._id ? null : contact._id)}
                            className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded transition-colors"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                          <AnimatePresence>
                            {dropdownOpen === contact._id && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-modal border border-border py-1 z-10"
                              >
                                <button
                                  onClick={() => handleDelete(contact._id)}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        contact={selectedContact}
      />

      {/* Contact Detail View */}
      <ContactDetail
        isOpen={!!viewingContact}
        onClose={() => setViewingContact(null)}
        contact={viewingContact}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default Contacts;
