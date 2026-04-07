import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Calendar, Clock, CheckCircle2, Circle, AlertCircle, Phone, Mail, Users, Play, Tag, Edit, Trash2, Building2, User, DollarSign } from 'lucide-react';
import Button from '../common/Button';

const taskTypes = {
  call: { label: 'Call', icon: Phone, color: 'bg-blue-100 text-blue-700' },
  email: { label: 'Email', icon: Mail, color: 'bg-green-100 text-green-700' },
  meeting: { label: 'Meeting', icon: Users, color: 'bg-purple-100 text-purple-700' },
  demo: { label: 'Demo', icon: Play, color: 'bg-amber-100 text-amber-700' },
  follow_up: { label: 'Follow-up', icon: FileText, color: 'bg-slate-100 text-slate-700' },
};

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-slate-100 text-slate-600',
};

const statusColors = {
  pending: 'bg-slate-100 text-slate-600',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
};

const TaskDetail = ({ isOpen, onClose, task, onEdit, onComplete }) => {
  if (!task) return null;

  const TaskIcon = taskTypes[task.type]?.icon || FileText;
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRelativeDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dueDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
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
              <h2 className="text-lg font-semibold text-text-primary">Task Details</h2>
              <div className="flex items-center gap-2">
                {task.status !== 'completed' && (
                  <button
                    onClick={() => onComplete(task._id)}
                    className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                    title="Mark as Complete"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={() => onEdit(task)}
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
              {/* Task Header */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-sm font-medium flex items-center gap-1.5 ${taskTypes[task.type]?.color || 'bg-slate-100'}`}>
                    <TaskIcon className="w-4 h-4" />
                    {taskTypes[task.type]?.label || task.type}
                  </span>
                  <span className={`px-2.5 py-1 rounded-lg text-sm font-medium ${priorityColors[task.priority]}`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                  </span>
                </div>
                <h3 className={`text-xl font-bold text-text-primary ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
                  {task.title}
                </h3>
              </div>

              {/* Status Banner */}
              <div className={`p-4 rounded-xl flex items-center gap-3 ${statusColors[task.status]}`}>
                {task.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : task.status === 'in_progress' ? (
                  <Circle className="w-6 h-6" />
                ) : (
                  <AlertCircle className="w-6 h-6" />
                )}
                <div>
                  <p className="font-medium">
                    {task.status === 'completed' 
                      ? 'Completed' 
                      : task.status === 'in_progress' 
                        ? 'In Progress' 
                        : 'Pending'}
                  </p>
                  {task.status === 'completed' && task.completedAt && (
                    <p className="text-sm opacity-80">
                      Completed on {formatDate(task.completedAt)}
                    </p>
                  )}
                </div>
              </div>

              {/* Due Date */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Due Date
                </h4>
                <div className={`p-4 rounded-lg flex items-center gap-3 ${isOverdue ? 'bg-red-50' : 'bg-slate-50'}`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isOverdue ? 'bg-red-100' : 'bg-primary-light'}`}>
                    <Calendar className={`w-5 h-5 ${isOverdue ? 'text-red-600' : 'text-primary'}`} />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{formatDate(task.dueDate)}</p>
                    <p className={`text-sm ${isOverdue ? 'text-red-600' : 'text-text-secondary'}`}>
                      {formatRelativeDate(task.dueDate)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Related To */}
              {task.relatedTo && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Related To
                  </h4>
                  <div className="p-4 rounded-lg bg-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                        {task.relatedTo.type === 'deal' && <DollarSign className="w-5 h-5 text-primary" />}
                        {task.relatedTo.type === 'contact' && <User className="w-5 h-5 text-primary" />}
                        {task.relatedTo.type === 'company' && <Building2 className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary capitalize">{task.relatedTo.type}</p>
                        <p className="font-medium text-text-primary">{task.relatedTo.name}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Description */}
              {task.description && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Description
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-text-secondary whitespace-pre-wrap">{task.description}</p>
                  </div>
                </div>
              )}

              {/* Tags */}
              {task.tags && task.tags.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag, index) => (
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

              {/* Assigned To */}
              {task.assignedTo && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                    Assigned To
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-sm font-medium text-primary">
                      {task.assignedTo.firstName?.[0]}{task.assignedTo.lastName?.[0]}
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">
                        {task.assignedTo.firstName} {task.assignedTo.lastName}
                      </p>
                      <p className="text-sm text-text-secondary">Sales Rep</p>
                    </div>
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
                    <Clock className="w-4 h-4" />
                    <span>Created: {formatDate(task.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {task.status !== 'completed' && (
                <div className="pt-4">
                  <Button 
                    onClick={() => onComplete(task._id)} 
                    className="w-full"
                    variant="secondary"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Mark as Complete
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TaskDetail;
