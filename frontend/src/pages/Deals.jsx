import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  DollarSign,
  Building2,
  User,
  Calendar,
  TrendingUp,
  Target,
  CheckCircle2,
  XCircle,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  fetchDeals,
  fetchDealStats,
  moveDealStage,
  setDraggedDeal,
  clearDraggedDeal,
  updateDealStageOptimistic,
  setFilters,
  clearFilters,
} from '../store/slices/dealsSlice';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import DealCard from '../components/deals/DealCard';
import DealModal from '../components/deals/DealModal';
import DealDetail from '../components/deals/DealDetail';

const stages = [
  { id: 'lead', label: 'Lead', color: 'bg-slate-100 border-slate-200', headerColor: 'bg-slate-50', probability: 10 },
  { id: 'qualified', label: 'Qualified', color: 'bg-blue-50 border-blue-100', headerColor: 'bg-blue-50', probability: 25 },
  { id: 'proposal', label: 'Proposal', color: 'bg-amber-50 border-amber-100', headerColor: 'bg-amber-50', probability: 50 },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-purple-50 border-purple-100', headerColor: 'bg-purple-50', probability: 75 },
  { id: 'closed_won', label: 'Closed Won', color: 'bg-green-50 border-green-100', headerColor: 'bg-green-50', probability: 100 },
  { id: 'closed_lost', label: 'Closed Lost', color: 'bg-red-50 border-red-100', headerColor: 'bg-red-50', probability: 0 },
];

const Deals = () => {
  const dispatch = useDispatch();
  const { deals, stats, isLoading, filters, draggedDeal } = useSelector((state) => state.deals);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [viewingDeal, setViewingDeal] = useState(null);
  const [viewMode, setViewMode] = useState('board'); // 'board' or 'list'
  const [dragOverStage, setDragOverStage] = useState(null);

  useEffect(() => {
    dispatch(fetchDeals(filters));
    dispatch(fetchDealStats());
  }, [dispatch, filters]);

  const getDealsByStage = (stageId) => {
    return deals.filter(deal => deal.stage === stageId);
  };

  const getStageTotal = (stageId) => {
    return getDealsByStage(stageId).reduce((sum, deal) => sum + (deal.value || 0), 0);
  };

  const formatCurrency = (value) => {
    if (!value) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  const handleDragStart = (deal) => {
    dispatch(setDraggedDeal(deal));
  };

  const handleDragEnd = () => {
    dispatch(clearDraggedDeal());
    setDragOverStage(null);
  };

  const handleDragOver = (e, stageId) => {
    e.preventDefault();
    setDragOverStage(stageId);
  };

  const handleDrop = async (e, stageId) => {
    e.preventDefault();
    if (draggedDeal && draggedDeal.stage !== stageId) {
      // Optimistic update
      dispatch(updateDealStageOptimistic({ id: draggedDeal._id, stage: stageId }));
      // API call
      await dispatch(moveDealStage({ id: draggedDeal._id, stage: stageId }));
      // Refresh stats
      dispatch(fetchDealStats());
    }
    setDragOverStage(null);
  };

  const handleAddNew = () => {
    setSelectedDeal(null);
    setIsModalOpen(true);
  };

  const handleEdit = (deal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleView = (deal) => {
    setViewingDeal(deal);
  };

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Deals Pipeline</h1>
          <p className="text-text-secondary mt-1">Manage your sales pipeline and track deals</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Deal
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Deals</p>
              <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Pipeline Value</p>
              <p className="text-2xl font-bold text-text-primary">{formatCurrency(stats.totalValue)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Weighted Value</p>
              <p className="text-2xl font-bold text-text-primary">{formatCurrency(stats.weightedValue)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Won</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.wonValue)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search deals..."
            value={filters.search}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm
                       placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          {filters.search && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-primary hover:text-primary-hover font-medium px-2"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setViewMode('board')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'board' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
            title="Board View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Board View */}
      {viewMode === 'board' ? (
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
          {stages.map((stage) => {
            const stageDeals = getDealsByStage(stage.id);
            const stageTotal = getStageTotal(stage.id);
            const isDragOver = dragOverStage === stage.id;
            
            return (
              <div
                key={stage.id}
                className={`flex-shrink-0 w-80 ${stage.color} rounded-xl border-2 transition-all
                  ${isDragOver ? 'border-primary ring-2 ring-primary/20' : 'border-transparent'}`}
                onDragOver={(e) => handleDragOver(e, stage.id)}
                onDrop={(e) => handleDrop(e, stage.id)}
                onDragLeave={() => setDragOverStage(null)}
              >
                {/* Stage Header */}
                <div className={`${stage.headerColor} px-4 py-3 rounded-t-xl border-b border-border/50`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-text-primary">{stage.label}</h3>
                      <span className="px-2 py-0.5 bg-white/70 rounded-full text-xs font-medium text-text-secondary">
                        {stageDeals.length}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-text-secondary">
                      {formatCurrency(stageTotal)}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-text-secondary">
                    {stage.probability > 0 && stage.probability < 100 && `${stage.probability}% probability`}
                  </div>
                </div>

                {/* Deals List */}
                <div className="p-3 space-y-3 min-h-[200px]">
                  <AnimatePresence mode="popLayout">
                    {stageDeals.map((deal) => (
                      <DealCard
                        key={deal._id}
                        deal={deal}
                        onDragStart={() => handleDragStart(deal)}
                        onDragEnd={handleDragEnd}
                        onEdit={() => handleEdit(deal)}
                        onView={() => handleView(deal)}
                      />
                    ))}
                  </AnimatePresence>
                  
                  {stageDeals.length === 0 && (
                    <div className="text-center py-8 text-text-secondary text-sm">
                      No deals in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // List View
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Deal
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Company
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Stage
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Value
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Probability
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Close Date
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-text-secondary">
                      Loading deals...
                    </td>
                  </tr>
                ) : deals.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-text-secondary">
                      No deals found. Add your first deal to get started.
                    </td>
                  </tr>
                ) : (
                  deals.map((deal) => (
                    <motion.tr
                      key={deal._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-text-primary">{deal.title}</p>
                          <p className="text-sm text-text-secondary">{deal.contactName}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Building2 className="w-4 h-4" />
                          {deal.companyName}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium
                          ${deal.stage === 'lead' ? 'bg-slate-100 text-slate-600' : ''}
                          ${deal.stage === 'qualified' ? 'bg-blue-100 text-blue-700' : ''}
                          ${deal.stage === 'proposal' ? 'bg-amber-100 text-amber-700' : ''}
                          ${deal.stage === 'negotiation' ? 'bg-purple-100 text-purple-700' : ''}
                          ${deal.stage === 'closed_won' ? 'bg-green-100 text-green-700' : ''}
                          ${deal.stage === 'closed_lost' ? 'bg-red-100 text-red-700' : ''}
                        `}>
                          {stages.find(s => s.id === deal.stage)?.label || deal.stage}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-text-primary">
                        {formatCurrency(deal.value)}
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        {deal.probability}%
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {deal.expectedCloseDate ? new Date(deal.expectedCloseDate).toLocaleDateString() : '-'}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleView(deal)}
                            className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary-light rounded transition-colors"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Deal Modal */}
      <DealModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        deal={selectedDeal}
      />

      {/* Deal Detail View */}
      <DealDetail
        isOpen={!!viewingDeal}
        onClose={() => setViewingDeal(null)}
        deal={viewingDeal}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default Deals;
