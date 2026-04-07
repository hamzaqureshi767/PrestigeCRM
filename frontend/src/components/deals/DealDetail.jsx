import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, Building2, User, Calendar, Tag, FileText, Edit, TrendingUp, CheckCircle2, XCircle, Clock } from 'lucide-react';
import Button from '../common/Button';

const stages = [
  { id: 'lead', label: 'Lead', color: 'bg-slate-100 text-slate-600' },
  { id: 'qualified', label: 'Qualified', color: 'bg-blue-100 text-blue-700' },
  { id: 'proposal', label: 'Proposal', color: 'bg-amber-100 text-amber-700' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-purple-100 text-purple-700' },
  { id: 'closed_won', label: 'Closed Won', color: 'bg-green-100 text-green-700' },
  { id: 'closed_lost', label: 'Closed Lost', color: 'bg-red-100 text-red-700' },
];

const DealDetail = ({ isOpen, onClose, deal, onEdit }) => {
  if (!deal) return null;

  const formatCurrency = (value) => {
    if (!value) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStageIcon = (stage) => {
    switch (stage) {
      case 'closed_won':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'closed_lost':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  const currentStage = stages.find(s => s.id === deal.stage);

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
              <h2 className="text-lg font-semibold text-text-primary">Deal Details</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(deal)}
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
              {/* Deal Header */}
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{deal.title}</h3>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${currentStage?.color || 'bg-slate-100'}`}>
                    {currentStage?.label || deal.stage}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {deal.probability}% probability
                  </span>
                </div>
              </div>

              {/* Value Card */}
              <div className="bg-primary-light rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Deal Value</p>
                    <p className="text-3xl font-bold text-primary">{formatCurrency(deal.value)}</p>
                  </div>
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center">
                    <DollarSign className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-primary/20">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Expected Revenue</span>
                    <span className="font-medium text-text-primary">
                      {formatCurrency((deal.value * deal.probability) / 100)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pipeline Progress */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Pipeline Progress
                </h4>
                <div className="relative">
                  {/* Progress Bar */}
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${deal.probability}%` }}
                    />
                  </div>
                  {/* Stage Indicators */}
                  <div className="flex justify-between mt-2">
                    {stages.slice(0, -1).map((stage) => (
                      <div 
                        key={stage.id}
                        className={`w-3 h-3 rounded-full ${
                          stages.findIndex(s => s.id === deal.stage) >= stages.findIndex(s => s.id === stage.id)
                            ? 'bg-primary' 
                            : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Company & Contact */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Associated With
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Company</p>
                      <p className="font-medium text-text-primary">{deal.companyName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Contact</p>
                      <p className="font-medium text-text-primary">{deal.contactName}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Timeline
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Expected Close</p>
                      <p className="font-medium text-text-primary">{formatDate(deal.expectedCloseDate)}</p>
                    </div>
                  </div>
                  {deal.actualCloseDate && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Actual Close</p>
                        <p className="font-medium text-text-primary">{formatDate(deal.actualCloseDate)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Source */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Source
                </h4>
                <div className="p-3 rounded-lg bg-slate-50">
                  <p className="text-text-primary capitalize">
                    {deal.source?.replace('_', ' ')}
                  </p>
                </div>
              </div>

              {/* Tags */}
              {deal.tags && deal.tags.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {deal.tags.map((tag, index) => (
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
              {deal.description && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Description
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-text-secondary whitespace-pre-wrap">{deal.description}</p>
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
                    <span>Created: {formatDate(deal.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <TrendingUp className="w-4 h-4" />
                    <span>Last Updated: {formatDate(deal.updatedAt)}</span>
                  </div>
                  {deal.assignedTo && (
                    <div className="flex items-center gap-2 text-text-secondary">
                      <div className="w-4 h-4 bg-primary-light rounded-full flex items-center justify-center text-xs text-primary font-medium">
                        {deal.assignedTo.firstName?.[0]}
                      </div>
                      <span>Assigned to: {deal.assignedTo.firstName} {deal.assignedTo.lastName}</span>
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

export default DealDetail;
