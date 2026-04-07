import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, Globe, Mail, Phone, MapPin, Users, DollarSign, Briefcase, Linkedin, Twitter, Calendar, Tag, FileText, Edit, ExternalLink } from 'lucide-react';
import Button from '../common/Button';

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

const CompanyDetail = ({ isOpen, onClose, company, onEdit }) => {
  if (!company) return null;

  const formatCurrency = (value) => {
    if (!value) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          
          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Company Details</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(company)}
                  className="p-2 text-text-secondary hover:text-primary hover:bg-primary-light rounded-lg transition-colors"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Company Header */}
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-10 h-10 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-text-primary">{company.name}</h3>
                  {company.domain && (
                    <p className="text-text-secondary text-sm mt-1">{company.domain}</p>
                  )}
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[company.status]}`}>
                      {statusLabels[company.status]}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${typeColors[company.type]}`}>
                      {typeLabels[company.type]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-text-secondary mb-1">
                    <Users className="w-4 h-4" />
                  </div>
                  <p className="text-xl font-bold text-text-primary">{company.contactsCount}</p>
                  <p className="text-xs text-text-secondary">Contacts</p>
                </div>
                <div className="text-center border-x border-border">
                  <div className="flex items-center justify-center gap-1 text-text-secondary mb-1">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <p className="text-xl font-bold text-text-primary">{company.dealsCount}</p>
                  <p className="text-xs text-text-secondary">Deals</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-text-secondary mb-1">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <p className="text-xl font-bold text-primary">{formatCurrency(company.dealsValue)}</p>
                  <p className="text-xs text-text-secondary">Value</p>
                </div>
              </div>

              {/* Company Info */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Company Information
                </h4>
                <div className="space-y-2">
                  {company.industry && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Industry</p>
                        <p className="text-text-primary font-medium">{company.industry}</p>
                      </div>
                    </div>
                  )}
                  {company.size && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Company Size</p>
                        <p className="text-text-primary font-medium">{company.size} employees</p>
                      </div>
                    </div>
                  )}
                  {company.revenue && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Annual Revenue</p>
                        <p className="text-text-primary font-medium">{company.revenue}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Info */}
              {(company.email || company.phone || company.website) && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Contact Information
                  </h4>
                  <div className="space-y-2">
                    {company.website && (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                          <Globe className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">Website</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors truncate">
                            {company.website}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-text-secondary" />
                      </a>
                    )}
                    {company.email && (
                      <a
                        href={`mailto:${company.email}`}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">Email</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors truncate">
                            {company.email}
                          </p>
                        </div>
                      </a>
                    )}
                    {company.phone && (
                      <a
                        href={`tel:${company.phone}`}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                          <Phone className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">Phone</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors">
                            {company.phone}
                          </p>
                        </div>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Address */}
              {company.address && (company.address.street || company.address.city) && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Address
                  </h4>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-text-primary">{company.address.street}</p>
                      <p className="text-text-primary">
                        {company.address.city}, {company.address.state} {company.address.zipCode}
                      </p>
                      <p className="text-text-secondary">{company.address.country}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Links */}
              {(company.linkedin || company.twitter) && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Social Links
                  </h4>
                  <div className="space-y-2">
                    {company.linkedin && (
                      <a
                        href={`https://${company.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Linkedin className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">LinkedIn</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors truncate">
                            {company.linkedin}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-text-secondary" />
                      </a>
                    )}
                    {company.twitter && (
                      <a
                        href={`https://twitter.com/${company.twitter.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-sky-50 rounded-lg flex items-center justify-center">
                          <Twitter className="w-5 h-5 text-sky-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">Twitter</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors">
                            {company.twitter}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-text-secondary" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Tags */}
              {company.tags && company.tags.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {company.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {company.description && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Description
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-text-secondary whitespace-pre-wrap">{company.description}</p>
                  </div>
                </div>
              )}

              {/* Metadata */}
              <div className="space-y-3 pt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Activity
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span>Created: {formatDate(company.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span>Last Activity: {formatDate(company.lastActivityAt)}</span>
                  </div>
                  {company.assignedTo && (
                    <div className="flex items-center gap-2 text-text-secondary">
                      <div className="w-4 h-4 bg-primary-light rounded-full flex items-center justify-center text-xs text-primary font-medium">
                        {company.assignedTo.firstName?.[0]}
                      </div>
                      <span>Assigned to: {company.assignedTo.firstName} {company.assignedTo.lastName}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CompanyDetail;
