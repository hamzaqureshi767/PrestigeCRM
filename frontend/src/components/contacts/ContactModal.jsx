import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Building2, Briefcase, Tag, Globe, Linkedin, Twitter, FileText } from 'lucide-react';
import { createContact, updateContact } from '../../store/slices/contactsSlice';
import Button from '../common/Button';
import Input from '../common/Input';

const ContactModal = ({ isOpen, onClose, contact }) => {
  const dispatch = useDispatch();
  const { isSubmitting } = useSelector((state) => state.contacts);
  
  const isEditing = !!contact;
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    mobile: '',
    jobTitle: '',
    companyName: '',
    status: 'lead',
    source: 'other',
    tags: [],
    website: '',
    linkedin: '',
    twitter: '',
    notes: '',
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (contact) {
      setFormData({
        firstName: contact.firstName || '',
        lastName: contact.lastName || '',
        email: contact.email || '',
        phone: contact.phone || '',
        mobile: contact.mobile || '',
        jobTitle: contact.jobTitle || '',
        companyName: contact.companyName || '',
        status: contact.status || 'lead',
        source: contact.source || 'other',
        tags: contact.tags || [],
        website: contact.website || '',
        linkedin: contact.linkedin || '',
        twitter: contact.twitter || '',
        notes: contact.notes || '',
      });
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        mobile: '',
        jobTitle: '',
        companyName: '',
        status: 'lead',
        source: 'other',
        tags: [],
        website: '',
        linkedin: '',
        twitter: '',
        notes: '',
      });
    }
    setErrors({});
    setTagInput('');
  }, [contact, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEditing) {
      await dispatch(updateContact({ id: contact._id, data: formData }));
    } else {
      await dispatch(createContact(formData));
    }
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData((prev) => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  if (!isOpen) return null;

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
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h2 className="text-lg font-semibold text-text-primary">
                  {isEditing ? 'Edit Contact' : 'Add New Contact'}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      error={errors.firstName}
                      icon={User}
                      placeholder="John"
                    />
                    <Input
                      label="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      error={errors.lastName}
                      icon={User}
                      placeholder="Doe"
                    />
                  </div>
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    icon={Mail}
                    placeholder="john@example.com"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      icon={Phone}
                      placeholder="+1 (555) 123-4567"
                    />
                    <Input
                      label="Mobile"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      icon={Phone}
                      placeholder="+1 (555) 987-6543"
                    />
                  </div>
                </div>

                {/* Company Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Company Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Company"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      icon={Building2}
                      placeholder="Acme Inc."
                    />
                    <Input
                      label="Job Title"
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      icon={Briefcase}
                      placeholder="Sales Manager"
                    />
                  </div>
                </div>

                {/* Status & Source */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Status & Source
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Status
                      </label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      >
                        <option value="lead">Lead</option>
                        <option value="active">Active</option>
                        <option value="customer">Customer</option>
                        <option value="inactive">Inactive</option>
                        <option value="churned">Churned</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Source
                      </label>
                      <select
                        name="source"
                        value={formData.source}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      >
                        <option value="website">Website</option>
                        <option value="referral">Referral</option>
                        <option value="social_media">Social Media</option>
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="event">Event</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Tags
                  </h3>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {formData.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-primary-light text-primary rounded text-sm"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="hover:text-primary-hover"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleAddTag}
                      placeholder="Type tag and press Enter"
                      className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm
                                 placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Social Links
                  </h3>
                  <Input
                    label="Website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    icon={Globe}
                    placeholder="https://example.com"
                  />
                  <Input
                    label="LinkedIn"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    icon={Linkedin}
                    placeholder="linkedin.com/in/username"
                  />
                  <Input
                    label="Twitter"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleChange}
                    icon={Twitter}
                    placeholder="@username"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Notes
                  </h3>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Add notes about this contact..."
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                                 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-border">
                  <Button type="button" variant="secondary" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" isLoading={isSubmitting}>
                    {isEditing ? 'Update Contact' : 'Create Contact'}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
