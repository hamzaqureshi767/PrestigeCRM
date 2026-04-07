import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Calendar, Tag, Clock, Phone, Mail, Users, Play, AlertCircle } from 'lucide-react';
import { createTask, updateTask } from '../../store/slices/tasksSlice';
import Button from '../common/Button';
import Input from '../common/Input';

const taskTypes = [
  { id: 'call', label: 'Call', icon: Phone },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'meeting', label: 'Meeting', icon: Users },
  { id: 'demo', label: 'Demo', icon: Play },
  { id: 'follow_up', label: 'Follow-up', icon: FileText },
];

const priorities = [
  { id: 'high', label: 'High', color: 'bg-red-100 text-red-700' },
  { id: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700' },
  { id: 'low', label: 'Low', color: 'bg-slate-100 text-slate-600' },
];

const statuses = [
  { id: 'pending', label: 'Pending' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

// Mock data for related entities
const mockDeals = [
  { _id: '1', name: 'Enterprise Software License' },
  { _id: '2', name: 'AI Platform License' },
  { _id: '3', name: 'Global Implementation' },
];

const mockContacts = [
  { _id: '1', firstName: 'Sarah', lastName: 'Johnson' },
  { _id: '2', firstName: 'Michael', lastName: 'Chen' },
  { _id: '3', firstName: 'Emily', lastName: 'Davis' },
];

const mockCompanies = [
  { _id: '1', name: 'TechCorp Inc.' },
  { _id: '2', name: 'Innovate Co' },
  { _id: '3', name: 'GlobalTech Solutions' },
];

const TaskModal = ({ isOpen, onClose, task }) => {
  const dispatch = useDispatch();
  const { isSubmitting } = useSelector((state) => state.tasks);
  
  const isEditing = !!task;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'call',
    priority: 'medium',
    status: 'pending',
    dueDate: '',
    dueTime: '',
    relatedToType: '',
    relatedToId: '',
    tags: [],
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      const dueDateTime = task.dueDate ? new Date(task.dueDate) : null;
      setFormData({
        title: task.title || '',
        description: task.description || '',
        type: task.type || 'call',
        priority: task.priority || 'medium',
        status: task.status || 'pending',
        dueDate: dueDateTime ? dueDateTime.toISOString().split('T')[0] : '',
        dueTime: dueDateTime ? dueDateTime.toTimeString().slice(0, 5) : '',
        relatedToType: task.relatedTo?.type || '',
        relatedToId: task.relatedTo?.id || '',
        tags: task.tags || [],
      });
    } else {
      setFormData({
        title: '',
        description: '',
        type: 'call',
        priority: 'medium',
        status: 'pending',
        dueDate: '',
        dueTime: '',
        relatedToType: '',
        relatedToId: '',
        tags: [],
      });
    }
    setErrors({});
    setTagInput('');
  }, [task, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Task title is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const data = {
      ...formData,
      dueDate: formData.dueDate 
        ? `${formData.dueDate}T${formData.dueTime || '09:00'}:00Z` 
        : null,
      relatedTo: formData.relatedToType && formData.relatedToId
        ? {
            type: formData.relatedToType,
            id: formData.relatedToId,
            name: getRelatedName(formData.relatedToType, formData.relatedToId),
          }
        : null,
    };

    if (isEditing) {
      await dispatch(updateTask({ id: task._id, data }));
    } else {
      await dispatch(createTask(data));
    }
    onClose();
  };

  const getRelatedName = (type, id) => {
    switch (type) {
      case 'deal':
        return mockDeals.find(d => d._id === id)?.name || '';
      case 'contact':
        const contact = mockContacts.find(c => c._id === id);
        return contact ? `${contact.firstName} ${contact.lastName}` : '';
      case 'company':
        return mockCompanies.find(c => c._id === id)?.name || '';
      default:
        return '';
    }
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

  const getRelatedOptions = () => {
    switch (formData.relatedToType) {
      case 'deal':
        return mockDeals;
      case 'contact':
        return mockContacts.map(c => ({ _id: c._id, name: `${c.firstName} ${c.lastName}` }));
      case 'company':
        return mockCompanies;
      default:
        return [];
    }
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
            <div className="bg-white rounded-xl shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h2 className="text-lg font-semibold text-text-primary">
                  {isEditing ? 'Edit Task' : 'Add New Task'}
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
                {/* Task Title */}
                <Input
                  label="Task Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  error={errors.title}
                  icon={FileText}
                  placeholder="Follow up with prospect"
                />

                {/* Task Type */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Task Type
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {taskTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, type: type.id }))}
                          className={`flex flex-col items-center gap-1 p-3 rounded-lg border transition-colors
                            ${formData.type === type.id 
                              ? 'border-primary bg-primary-light text-primary' 
                              : 'border-border hover:border-primary/50 text-text-secondary'
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-xs">{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Priority & Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Priority
                    </label>
                    <div className="space-y-2">
                      {priorities.map((priority) => (
                        <button
                          key={priority.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, priority: priority.id }))}
                          className={`w-full px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors
                            ${formData.priority === priority.id 
                              ? priority.color 
                              : 'bg-slate-100 text-text-secondary hover:bg-slate-200'
                            }`}
                        >
                          {priority.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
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
                      {statuses.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Due Date & Time */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Due Date & Time
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                      <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      />
                    </div>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                      <input
                        type="time"
                        name="dueTime"
                        value={formData.dueTime}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                   text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                   focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Related To */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Related To
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      name="relatedToType"
                      value={formData.relatedToType}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="">Select Type</option>
                      <option value="deal">Deal</option>
                      <option value="contact">Contact</option>
                      <option value="company">Company</option>
                    </select>
                    <select
                      name="relatedToId"
                      value={formData.relatedToId}
                      onChange={handleChange}
                      disabled={!formData.relatedToType}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all disabled:bg-slate-50 disabled:text-slate-400"
                    >
                      <option value="">Select {formData.relatedToType || 'Item'}</option>
                      {getRelatedOptions().map((item) => (
                        <option key={item._id} value={item._id}>{item.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Tags
                  </label>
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
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Add details about this task..."
                    className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                               text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                               focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-border">
                  <Button type="button" variant="secondary" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" isLoading={isSubmitting}>
                    {isEditing ? 'Update Task' : 'Create Task'}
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

export default TaskModal;
