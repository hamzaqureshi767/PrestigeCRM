import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Briefcase,
  TrendingUp,
  Users,
  CheckCircle,
} from 'lucide-react';
import {
  fetchOverview,
  fetchFunnelData,
  fetchRecentActivity,
  fetchTasksDue,
} from '../store/slices/dashboardSlice';
import StatCard from '../components/dashboard/StatCard';
import FunnelChart from '../components/dashboard/FunnelChart';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import TaskList from '../components/dashboard/TaskList';

const Dashboard = () => {
  const dispatch = useDispatch();
  const {
    overview,
    funnelData,
    recentActivity,
    tasksDue,
    isLoading,
  } = useSelector((state) => state.dashboard);

  // Mock fallback values for dashboard
  const mockOverview = {
    totalRevenue: 284500,
    revenueChange: 12.5,
    closedDeals: 18,
    pipelineValue: 1250000,
    conversionRate: 24.8,
  };

  const mockFunnelData = [
    { name: 'Leads', value: 450, totalValue: 12500000, color: '#3b82f6' },
    { name: 'Qualified', value: 320, totalValue: 8900000, color: '#6366f1' },
    { name: 'Proposal', value: 180, totalValue: 5200000, color: '#8b5cf6' },
    { name: 'Negotiation', value: 95, totalValue: 2850000, color: '#a855f7' },
    { name: 'Closed Won', value: 42, totalValue: 1250000, color: '#22c55e' },
  ];

  useEffect(() => {
    dispatch(fetchOverview());
    dispatch(fetchFunnelData());
    dispatch(fetchRecentActivity());
    dispatch(fetchTasksDue());
  }, [dispatch]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-2 bg-white border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="month">This Month</option>
            <option value="week">This Week</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={overview.totalRevenue || mockOverview.totalRevenue}
          change={overview.revenueChange || mockOverview.revenueChange}
          changeLabel="vs last month"
          icon={DollarSign}
          format="currency"
          isLoading={isLoading.overview}
        />
        <StatCard
          title="Deals Closed"
          value={overview.closedDeals || mockOverview.closedDeals}
          icon={Briefcase}
          isLoading={isLoading.overview}
        />
        <StatCard
          title="Pipeline Value"
          value={overview.pipelineValue || mockOverview.pipelineValue}
          icon={TrendingUp}
          format="currency"
          isLoading={isLoading.overview}
        />
        <StatCard
          title="Conversion Rate"
          value={overview.conversionRate || mockOverview.conversionRate}
          icon={Users}
          format="percentage"
          isLoading={isLoading.overview}
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel Chart - Takes up 2 columns */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <FunnelChart
            data={funnelData && funnelData.length > 0 && funnelData[0]?.count > 0 ? funnelData : mockFunnelData}
            isLoading={isLoading.funnel}
          />
        </motion.div>

        {/* Right Column */}
        <motion.div variants={itemVariants} className="space-y-6">
          <TaskList
            tasks={tasksDue}
            isLoading={isLoading.tasks}
          />
        </motion.div>
      </div>

      {/* Bottom Section */}
      <motion.div variants={itemVariants}>
        <ActivityFeed
          activities={recentActivity}
          isLoading={isLoading.activity}
        />
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
