import { motion } from 'framer-motion';
import { DollarSign, Building2, User, Calendar, MoreHorizontal, GripVertical } from 'lucide-react';

const DealCard = ({ deal, onDragStart, onDragEnd, onEdit, onView }) => {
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
    if (!dateString) return '-';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `${diffDays} days`;
  };

  const getProbabilityColor = (probability) => {
    if (probability >= 75) return 'bg-green-100 text-green-700';
    if (probability >= 50) return 'bg-amber-100 text-amber-700';
    if (probability >= 25) return 'bg-blue-100 text-blue-700';
    return 'bg-slate-100 text-slate-600';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className="bg-white rounded-lg p-4 shadow-sm border border-border cursor-move hover:border-primary/30 transition-all group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h4 
          className="font-medium text-text-primary text-sm line-clamp-2 flex-1 mr-2 cursor-pointer hover:text-primary"
          onClick={onView}
        >
          {deal.title}
        </h4>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView();
            }}
            className="p-1 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          <div className="p-1 text-text-secondary cursor-grab active:cursor-grabbing">
            <GripVertical className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Value */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center gap-1 text-text-primary font-semibold">
          <DollarSign className="w-4 h-4" />
          {formatCurrency(deal.value)}
        </div>
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getProbabilityColor(deal.probability)}`}>
          {deal.probability}%
        </span>
      </div>

      {/* Company & Contact */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Building2 className="w-3.5 h-3.5" />
          <span className="truncate">{deal.companyName}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <User className="w-3.5 h-3.5" />
          <span className="truncate">{deal.contactName}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1 text-xs text-text-secondary">
          <Calendar className="w-3.5 h-3.5" />
          <span className={deal.expectedCloseDate && new Date(deal.expectedCloseDate) < new Date() ? 'text-red-500' : ''}>
            {formatDate(deal.expectedCloseDate)}
          </span>
        </div>
        
        {/* Tags */}
        {deal.tags && deal.tags.length > 0 && (
          <div className="flex gap-1">
            {deal.tags.slice(0, 2).map((tag, i) => (
              <span
                key={i}
                className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {deal.tags.length > 2 && (
              <span className="text-xs text-text-secondary">+{deal.tags.length - 2}</span>
            )}
          </div>
        )}
      </div>

      {/* Assigned User */}
      {deal.assignedTo && (
        <div className="mt-3 flex items-center gap-2">
          <div className="w-6 h-6 bg-primary-light rounded-full flex items-center justify-center text-xs font-medium text-primary">
            {deal.assignedTo.firstName?.[0]}{deal.assignedTo.lastName?.[0]}
          </div>
          <span className="text-xs text-text-secondary">
            {deal.assignedTo.firstName} {deal.assignedTo.lastName}
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default DealCard;
