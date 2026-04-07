import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Users,
  Activity,
  Clock,
  PieChart,
  BarChart3,
  Calendar,
  ChevronDown,
  Award,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { fetchAnalytics, setTimeRange } from '../store/slices/analyticsSlice';
import Card from '../components/common/Card';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

const KPICard = ({ title, value, change, changeLabel, icon: Icon, color, prefix = '' }) => {
  const safeChange = change === undefined || change === null || isNaN(change) ? 0 : change;
  const isPositive = safeChange >= 0;
  const displayValue = value === undefined || value === null ? '-' : 
    typeof value === 'number' ? `${prefix}${value.toLocaleString()}` : `${prefix}${value}`;
  
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">
            {displayValue}
          </p>
          <div className="flex items-center gap-1 mt-2">
            {isPositive ? (
              <ArrowUpRight className="w-4 h-4 text-green-500" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-red-500" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {Math.abs(safeChange)}%
            </span>
            <span className="text-sm text-text-secondary">{changeLabel}</span>
          </div>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </Card>
  );
};

const Analytics = () => {
  const dispatch = useDispatch();
  const { data, summary, isLoading, timeRange } = useSelector((state) => state.analytics);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    dispatch(fetchAnalytics(timeRange));
  }, [dispatch, timeRange]);

  const formatCurrency = (value) => {
    if (value === undefined || value === null || isNaN(value)) return '$0';
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  const formatNumber = (value) => {
    if (value === undefined || value === null || isNaN(value)) return '0';
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value;
  };

  const safeValue = (value, defaultValue = 0) => {
    if (value === undefined || value === null || isNaN(value)) return defaultValue;
    return value;
  };

  // Mock fallback values for analytics
  const mockSummary = {
    totalRevenue: 2103000,
    revenueGrowth: 18.5,
    totalDeals: 52,
    dealsGrowth: 24,
    avgDealSize: 81730,
    dealSizeGrowth: 12,
    winRate: 74,
    winRateChange: 3,
    pipelineValue: 8150000,
    pipelineGrowth: 28,
    avgSalesCycle: 42,
    salesCycleChange: -5,
  };

  const mockPipelineVelocity = {
    winRate: 74,
    avgDealCycle: 42,
    avgDealValue: 81730,
  };

  const mockConversionRates = {
    leadToQualified: 78,
    qualifiedToProposal: 78,
    proposalToNegotiation: 64,
    negotiationToWon: 67,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-text-secondary">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-1">Track performance and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => dispatch(setTimeRange(e.target.value))}
            className="px-4 py-2 bg-white border border-border rounded-lg text-sm text-text-primary
                       focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="6m">Last 6 Months</option>
            <option value="12m">Last 12 Months</option>
            <option value="ytd">Year to Date</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard
          title="Total Revenue"
          value={safeValue(summary?.totalRevenue, mockSummary.totalRevenue)}
          change={safeValue(summary?.revenueGrowth, mockSummary.revenueGrowth)}
          changeLabel="vs last period"
          icon={DollarSign}
          color="bg-green-500"
          prefix="$"
        />
        <KPICard
          title="Total Deals"
          value={safeValue(summary?.totalDeals, mockSummary.totalDeals)}
          change={safeValue(summary?.dealsGrowth, mockSummary.dealsGrowth)}
          changeLabel="vs last period"
          icon={Target}
          color="bg-blue-500"
        />
        <KPICard
          title="Avg Deal Size"
          value={safeValue(summary?.avgDealSize, mockSummary.avgDealSize)}
          change={safeValue(summary?.dealSizeGrowth, mockSummary.dealSizeGrowth)}
          changeLabel="vs last period"
          icon={BarChart3}
          color="bg-purple-500"
          prefix="$"
        />
        <KPICard
          title="Win Rate"
          value={`${safeValue(summary?.winRate, mockSummary.winRate)}%`}
          change={safeValue(summary?.winRateChange, mockSummary.winRateChange)}
          changeLabel="vs last period"
          icon={Award}
          color="bg-amber-500"
        />
        <KPICard
          title="Pipeline Value"
          value={safeValue(summary?.pipelineValue, mockSummary.pipelineValue)}
          change={safeValue(summary?.pipelineGrowth, mockSummary.pipelineGrowth)}
          changeLabel="vs last period"
          icon={TrendingUp}
          color="bg-pink-500"
          prefix="$"
        />
        <KPICard
          title="Avg Sales Cycle"
          value={`${safeValue(summary?.avgSalesCycle, mockSummary.avgSalesCycle)} days`}
          change={safeValue(summary?.salesCycleChange, mockSummary.salesCycleChange)}
          changeLabel="vs last period"
          icon={Clock}
          color="bg-indigo-500"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border">
        {['overview', 'revenue', 'pipeline', 'team', 'activities'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium capitalize transition-colors relative
              ${activeTab === tab ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Revenue Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Revenue Overview</h3>
                <p className="text-sm text-text-secondary">Monthly revenue vs target</p>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.revenue?.monthly || []}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => `$${v / 1000}K`} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(v) => formatCurrency(v)}
                    contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    name="Revenue"
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Target"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Pipeline & Deals Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pipeline Funnel */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Pipeline Funnel</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.pipeline?.stages || []} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" tickFormatter={(v) => `$${v / 1000000}M`} />
                    <YAxis type="category" dataKey="stage" width={100} tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
                <div className="text-center">
                  <p className="text-2xl font-bold text-text-primary">{safeValue(data?.pipeline?.velocity?.winRate, mockPipelineVelocity.winRate)}%</p>
                  <p className="text-sm text-text-secondary">Win Rate</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-text-primary">{safeValue(data?.pipeline?.velocity?.avgDealCycle, mockPipelineVelocity.avgDealCycle)}</p>
                  <p className="text-sm text-text-secondary">Avg Days</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-text-primary">{formatCurrency(safeValue(data?.pipeline?.velocity?.avgDealValue, mockPipelineVelocity.avgDealValue))}</p>
                  <p className="text-sm text-text-secondary">Avg Deal</p>
                </div>
              </div>
            </Card>

            {/* Deals by Source */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Deals by Source</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={data?.deals?.bySource || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      nameKey="source"
                    >
                      {(data?.deals?.bySource || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Legend />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Team Performance */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6">Team Performance</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Team Member</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">Deals Created</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">Deals Won</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">Win Rate</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-text-secondary">Revenue</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-text-secondary">Activities</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.team || []).map((member, index) => (
                    <tr key={index} className="border-b border-border last:border-0 hover:bg-slate-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-sm font-medium text-primary">
                            {member.member.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium text-text-primary">{member.member}</p>
                            <p className="text-sm text-text-secondary">{member.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4 text-text-primary">{member.dealsCreated}</td>
                      <td className="text-center py-4 px-4 text-green-600 font-medium">{member.dealsWon}</td>
                      <td className="text-center py-4 px-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {member.winRate}%
                        </span>
                      </td>
                      <td className="text-right py-4 px-4 font-medium text-text-primary">
                        {formatCurrency(member.revenue)}
                      </td>
                      <td className="text-center py-4 px-4 text-text-primary">{member.activities}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Revenue Tab */}
      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6">Revenue Trend</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.revenue?.monthly || []}>
                  <defs>
                    <linearGradient id="colorRevenue2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(v) => `$${v / 1000}K`} />
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#colorRevenue2)"
                    name="Revenue"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Quarterly Revenue</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.revenue?.quarterly || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="quarter" />
                    <YAxis tickFormatter={(v) => `$${v / 1000000}M`} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Yearly Comparison</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.revenue?.yearly || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(v) => `$${v / 1000000}M`} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Pipeline Tab */}
      {activeTab === 'pipeline' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-6 lg:col-span-2">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Pipeline by Stage</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.pipeline?.stages || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={(v) => `$${v / 1000000}M`} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Stage Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={data?.pipeline?.stages || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="count"
                      nameKey="stage"
                    >
                      {(data?.pipeline?.stages || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6">Conversion Rates</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Lead → Qualified', value: safeValue(data?.pipeline?.conversionRates?.leadToQualified, mockConversionRates.leadToQualified) },
                { label: 'Qualified → Proposal', value: safeValue(data?.pipeline?.conversionRates?.qualifiedToProposal, mockConversionRates.qualifiedToProposal) },
                { label: 'Proposal → Negotiation', value: safeValue(data?.pipeline?.conversionRates?.proposalToNegotiation, mockConversionRates.proposalToNegotiation) },
                { label: 'Negotiation → Won', value: safeValue(data?.pipeline?.conversionRates?.negotiationToWon, mockConversionRates.negotiationToWon) },
              ].map((item, index) => (
                <div key={index} className="text-center p-4 bg-slate-50 rounded-xl">
                  <p className="text-3xl font-bold text-primary">{item.value}%</p>
                  <p className="text-sm text-text-secondary mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6">Team Leaderboard</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.team || []} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tickFormatter={(v) => `$${v / 1000000}M`} />
                  <YAxis type="category" dataKey="member" width={100} />
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="dealsWon" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* Activities Tab */}
      {activeTab === 'activities' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Activities by Type</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.activities?.byType || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="type" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Activities by Day</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.activities?.byDay || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="#6366f1"
                      strokeWidth={2}
                      dot={{ fill: '#6366f1' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
