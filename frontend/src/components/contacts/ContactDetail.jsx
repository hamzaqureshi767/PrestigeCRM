import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Building2, Briefcase, Globe, Linkedin, Twitter, Calendar, Tag, FileText, Edit, Trash2 } from 'lucide-react';
import Button from '../common/Button';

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

const sourceLabels = {
  website: 'Website',
  referral: 'Referral',
  social_media: 'Social Media',
  email: 'Email',
  phone: 'Phone',
  event: 'Event',
  other: 'Other',
  import: 'Import',
};

const ContactDetail = ({ isOpen, onClose, contact, onEdit }) => {
  if (!contact) return null;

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
              <h2 className="text-lg font-semibold text-text-primary">Contact Details</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(contact)}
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
              {/* Profile Header */}
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-semibold text-primary">
                    {contact.firstName?.[0]}{contact.lastName?.[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-text-primary">
                    {contact.firstName} {contact.lastName}
                  </h3>
                  {contact.jobTitle && (
                    <p className="text-text-secondary flex items-center gap-1 mt-1">
                      <Briefcase className="w-4 h-4" />
                      {contact.jobTitle}
                    </p>
                  )}
                  {contact.companyName && (
                    <p className="text-text-secondary flex items-center gap-1 mt-1">
                      <Building2 className="w-4 h-4" />
                      {contact.companyName}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[contact.status]}`}>
                      {statusLabels[contact.status]}
                    </span>
                    <span className="text-xs text-text-secondary">
                      Source: {sourceLabels[contact.source]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Contact Information
                </h4>
                <div className="space-y-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text-secondary">Email</p>
                      <p className="text-text-primary group-hover:text-primary transition-colors truncate">
                        {contact.email}
                      </p>
                    </div>
                  </a>
                  
                  {contact.phone && (
                    <a
                      href={`tel:${contact.phone}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-secondary">Phone</p>
                        <p className="text-text-primary group-hover:text-primary transition-colors">
                          {contact.phone}
                        </p>
                      </div>
                    </a>
                  )}
                  
                  {contact.mobile && (
                    <a
                      href={`tel:${contact.mobile}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-secondary">Mobile</p>
                        <p className="text-text-primary group-hover:text-primary transition-colors">
                          {contact.mobile}
                        </p>
                      </div>
                    </a>
                  )}
                </div>
              </div>

              {/* Social Links */}
              {(contact.website || contact.linkedin || contact.twitter) && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Social Links
                  </h4>
                  <div className="space-y-2">
                    {contact.website && (
                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                          <Globe className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary">Website</p>
                          <p className="text-text-primary group-hover:text-primary transition-colors truncate">
                            {contact.website}
                          </p>
                        </div>
                      </a>
                    )}
                    
                    {contact.linkedin && (
                      <a
                        href={`https://${contact.linkedin}`}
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
                            {contact.linkedin}
                          </p>
                        </div>
                      </a>
                    )}
                    
                    {contact.twitter && (
                      <a
                        href={`https://twitter.com/${contact.twitter.replace('@', '')}`}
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
                            {contact.twitter}
                          </p>
                        </div>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Tags */}
              {contact.tags && contact.tags.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {contact.tags.map((tag, index) => (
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

              {/* Notes */}
              {contact.notes && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Notes
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-text-secondary whitespace-pre-wrap">{contact.notes}</p>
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
                    <span>Created: {formatDate(contact.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Mail className="w-4 h-4" />
                    <span>Last Contacted: {formatDate(contact.lastContactedAt)}</span>
                  </div>
                  {contact.assignedTo && (
                    <div className="flex items-center gap-2 text-text-secondary">
                      <div className="w-4 h-4 bg-primary-light rounded-full flex items-center justify-center text-xs text-primary font-medium">
                        {contact.assignedTo.firstName?.[0]}
                      </div>
                      <span>Assigned to: {contact.assignedTo.firstName} {contact.assignedTo.lastName}</span>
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

export default ContactDetail;
