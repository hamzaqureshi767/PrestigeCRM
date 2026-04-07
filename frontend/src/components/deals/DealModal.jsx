import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, Building2, User, Calendar, Tag, FileText, Briefcase, Percent } from 'lucide-react';
import { createDeal, updateDeal } from '../../store/slices/dealsSlice';
import Button from '../common/Button';
import Input from '../common/Input';

const stages = [
  { id: 'lead', label: 'Lead', probability: 10 },
  { id: 'qualified', label: 'Qualified', probability: 25 },
  { id: 'proposal', label: 'Proposal', probability: 50 },
  { id: 'negotiation', label: 'Negotiation', probability: 75 },
  { id: 'closed_won', label: 'Closed Won', probability: 100 },
  { id: 'closed_lost', label: 'Closed Lost', probability: 0 },
];

const sources = ['website', 'referral', 'social_media', 'email', 'phone', 'event', 'other'];

// Mock companies and contacts for dropdown
const mockCompanies = [
  { _id: '1', name: 'TechCorp Inc.' },
  { _id: '2', name: 'Innovate Co' },
  { _id: '3', name: 'GlobalTech Solutions' },
  { _id: '4', name: 'StartupIO' },
  { _id: '5', name: 'Enterprise Solutions' },
  { _id: '6', name: 'FastGrowth Inc' },
  { _id: '7', name: 'Digital First Co' },
  { _id: '8', name: 'NextLevel Technologies' },
];

const mockContacts = [
  { _id: '1', firstName: 'Sarah', lastName: 'Johnson', companyId: '1' },
  { _id: '2', firstName: 'Michael', lastName: 'Chen', companyId: '2' },
  { _id: '3', firstName: 'Emily', lastName: 'Davis', companyId: '3' },
  { _id: '4', firstName: 'David', lastName: 'Wilson', companyId: '4' },
  { _id: '5', firstName: 'Jennifer', lastName: 'Martinez', companyId: '5' },
];

const DealModal = ({ isOpen, onClose, deal }) => {
  const dispatch = useDispatch();
  const { isSubmitting } = useSelector((state) => state.deals);
  
  const isEditing = !!deal;
  
  const [formData, setFormData] = useState({
    title: '',
    value: '',
    stage: 'lead',
    probability: 10,
    companyId: '',
    contactId: '',
    expectedCloseDate: '',
    source: 'website',
    tags: [],
    description: '',
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (deal) {
      setFormData({
        title: deal.title || '',
        value: deal.value || '',
        stage: deal.stage || 'lead',
        probability: deal.probability || 10,
        companyId: deal.companyId || '',
        contactId: deal.contactId || '',
        expectedCloseDate: deal.expectedCloseDate ? deal.expectedCloseDate.split('T')[0] : '',
        source: deal.source || 'website',
        tags: deal.tags || [],
        description: deal.description || '',
      });
    } else {
      setFormData({
        title: '',
        value: '',
        stage: 'lead',
        probability: 10,
        companyId: '',
        contactId: '',
        expectedCloseDate: '',
        source: 'website',
        tags: [],
        description: '',
      });
    }
    setErrors({});
    setTagInput('');
  }, [deal, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Deal title is required';
    if (!formData.value) newErrors.value = 'Deal value is required';
    if (formData.value && isNaN(formData.value)) newErrors.value = 'Value must be a number';
    if (!formData.companyId) newErrors.companyId = 'Company is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const data = {
      ...formData,
      value: Number(formData.value),
      companyName: mockCompanies.find(c => c._id === formData.companyId)?.name || '',
      contactName: mockContacts.find(c => c._id === formData.contactId)?.firstName + ' ' + 
                   mockContacts.find(c => c._id === formData.contactId)?.lastName || '',
    };

    if (isEditing) {
      await dispatch(updateDeal({ id: deal._id, data }));
    } else {
      await dispatch(createDeal(data));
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

  const handleStageChange = (stageId) => {
    const stage = stages.find(s => s.id === stageId);
    setFormData((prev) => ({ 
      ...prev, 
      stage: stageId,
      probability: stage?.probability || prev.probability,
    }));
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

  const filteredContacts = mockContacts.filter(c => c.companyId === formData.companyId);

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
                  {isEditing ? 'Edit Deal' : 'Add New Deal'}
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
                {/* Deal Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Deal Information
                  </h3>
                  <Input
                    label="Deal Title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    error={errors.title}
                    icon={Briefcase}
                    placeholder="Enterprise Software License"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Value"
                      name="value"
                      type="number"
                      value={formData.value}
                      onChange={handleChange}
                      error={errors.value}
                      icon={DollarSign}
                      placeholder="50000"
                    />
                    <Input
                      label="Probability (%)"
                      name="probability"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.probability}
                      onChange={handleChange}
                      icon={Percent}
                      placeholder="50"
                    />
                  </div>
                </div>

                {/* Stage */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Pipeline Stage
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {stages.map((stage) => (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleStageChange(stage.id)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
                          ${formData.stage === stage.id 
                            ? 'bg-primary text-white' 
                            : 'bg-slate-100 text-text-secondary hover:bg-slate-200'
                          }`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Company & Contact */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Company & Contact
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">
                      Company
                    </label>
                    <select
                      name="companyId"
                      value={formData.companyId}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="">Select Company</option>
                      {mockCompanies.map((company) => (
                        <option key={company._id} value={company._id}>{company.name}</option>
                      ))}
                    </select>
                    {errors.companyId && (
                      <p className="mt-1 text-sm text-danger">{errors.companyId}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">
                      Contact
                    </label>
                    <select
                      name="contactId"
                      value={formData.contactId}
                      onChange={handleChange}
                      disabled={!formData.companyId}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all disabled:bg-slate-50 disabled:text-slate-400"
                    >
                      <option value="">Select Contact</option>
                      {filteredContacts.map((contact) => (
                        <option key={contact._id} value={contact._id}>
                          {contact.firstName} {contact.lastName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dates & Source */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    Dates & Source
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">
                        Expected Close Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                        <input
                          type="date"
                          name="expectedCloseDate"
                          value={formData.expectedCloseDate}
                          onChange={handleChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                     text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                     focus:border-primary transition-all"
                        />
                      </div>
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
                        {sources.map((source) => (
                          <option key={source} value={source}>
                            {source.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </option>
                        ))}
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
                      placeholder="Add notes about this deal..."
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
                    {isEditing ? 'Update Deal' : 'Create Deal'}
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

export default DealModal;
