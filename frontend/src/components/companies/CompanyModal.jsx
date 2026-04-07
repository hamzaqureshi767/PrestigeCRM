import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, Globe, Mail, Phone, MapPin, Briefcase, DollarSign, Users, Tag, FileText, Linkedin, Twitter } from 'lucide-react';
import { createCompany, updateCompany } from '../../store/slices/companiesSlice';
import Button from '../common/Button';
import Input from '../common/Input';

const CompanyModal = ({ isOpen, onClose, company, industries }) => {
  const dispatch = useDispatch();
  const { isSubmitting } = useSelector((state) => state.companies);
  
  const isEditing = !!company;
  
  const [formData, setFormData] = useState({
    name: '',
    domain: '',
    industry: '',
    size: '',
    revenue: '',
    website: '',
    phone: '',
    email: '',
    status: 'lead',
    type: 'smb',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
    description: '',
    linkedin: '',
    twitter: '',
    tags: [],
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        domain: company.domain || '',
        industry: company.industry || '',
        size: company.size || '',
        revenue: company.revenue || '',
        website: company.website || '',
        phone: company.phone || '',
        email: company.email || '',
        status: company.status || 'lead',
        type: company.type || 'smb',
        address: {
          street: company.address?.street || '',
          city: company.address?.city || '',
          state: company.address?.state || '',
          zipCode: company.address?.zipCode || '',
          country: company.address?.country || '',
        },
        description: company.description || '',
        linkedin: company.linkedin || '',
        twitter: company.twitter || '',
        tags: company.tags || [],
      });
    } else {
      setFormData({
        name: '',
        domain: '',
        industry: '',
        size: '',
        revenue: '',
        website: '',
        phone: '',
        email: '',
        status: 'lead',
        type: 'smb',
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: '',
        },
        description: '',
        linkedin: '',
        twitter: '',
        tags: [],
      });
    }
    setErrors({});
    setTagInput('');
  }, [company, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Company name is required';
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEditing) {
      await dispatch(updateCompany({ id: company._id, data: formData }));
    } else {
      await dispatch(createCompany(formData));
    }
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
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
                  {isEditing ? 'Edit Company' : 'Add New Company'}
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
                  <Input
                    label="Company Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    icon={Building2}
                    placeholder="Acme Inc."
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Domain"
                      name="domain"
                      value={formData.domain}
                      onChange={handleChange}
                      icon={Globe}
                      placeholder="acme.com"
                    />
                    <Input
                      label="Website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      icon={Globe}
                      placeholder="https://acme.com"
                    />
                  </div>
                </div>

                {/* Company Details */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Company Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Industry
                      </label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      >
                        <option value="">Select Industry</option>
                        {industries.map((industry) => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                        <option value="Technology">Technology</option>
                        <option value="Software">Software</option>
                        <option value="Consulting">Consulting</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Finance">Finance</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Company Size
                      </label>
                      <select
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      >
                        <option value="">Select Size</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-500">201-500 employees</option>
                        <option value="501-1000">501-1000 employees</option>
                        <option value="1001-5000">1001-5000 employees</option>
                        <option value="5001-10000">5001-10000 employees</option>
                        <option value="10000+">10000+ employees</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Annual Revenue"
                      name="revenue"
                      value={formData.revenue}
                      onChange={handleChange}
                      icon={DollarSign}
                      placeholder="$10M - $50M"
                    />
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Company Type
                      </label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      >
                        <option value="smb">SMB</option>
                        <option value="mid-market">Mid-Market</option>
                        <option value="enterprise">Enterprise</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Contact Information
                  </h3>
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    icon={Mail}
                    placeholder="info@company.com"
                  />
                  <Input
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    icon={Phone}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                {/* Status */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Status
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">
                      Relationship Status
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
                      <option value="prospect">Prospect</option>
                      <option value="customer">Customer</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Address
                  </h3>
                  <Input
                    label="Street Address"
                    name="address.street"
                    value={formData.address.street}
                    onChange={handleChange}
                    icon={MapPin}
                    placeholder="123 Main St"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      name="address.city"
                      value={formData.address.city}
                      onChange={handleChange}
                      placeholder="San Francisco"
                    />
                    <Input
                      label="State"
                      name="address.state"
                      value={formData.address.state}
                      onChange={handleChange}
                      placeholder="CA"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="ZIP Code"
                      name="address.zipCode"
                      value={formData.address.zipCode}
                      onChange={handleChange}
                      placeholder="94105"
                    />
                    <Input
                      label="Country"
                      name="address.country"
                      value={formData.address.country}
                      onChange={handleChange}
                      placeholder="USA"
                    />
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Social Links
                  </h3>
                  <Input
                    label="LinkedIn"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    icon={Linkedin}
                    placeholder="linkedin.com/company/name"
                  />
                  <Input
                    label="Twitter"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleChange}
                    icon={Twitter}
                    placeholder="@company"
                  />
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

                {/* Description */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Description
                  </h3>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Add a description about this company..."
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
                    {isEditing ? 'Update Company' : 'Create Company'}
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

export default CompanyModal;
