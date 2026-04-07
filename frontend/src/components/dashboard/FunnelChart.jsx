import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TrendingDown, Users, Target, Award } from 'lucide-react';
import Card from '../common/Card';
import Skeleton from '../common/Skeleton';

const FunnelChart = ({ data, isLoading }) => {
  const chartData = useMemo(() => {
    // Handle both old format (stage/count/value) and new format (name/value/totalValue)
    return data?.map((item) => ({
      name: item.stage || item.name,
      value: item.count || item.value,
      totalValue: item.totalValue || item.total_value || 0,
      color: item.color,
    })) || [];
  }, [data]);

  // Calculate conversion rates between stages
  const conversionRates = useMemo(() => {
    if (chartData.length < 2) return [];
    const rates = [];
    for (let i = 0; i < chartData.length - 1; i++) {
      const current = chartData[i].value;
      const next = chartData[i + 1].value;
      const rate = current > 0 ? Math.round((next / current) * 100) : 0;
      rates.push({
        from: chartData[i].name,
        to: chartData[i + 1].name,
        rate,
      });
    }
    return rates;
  }, [chartData]);

  // Calculate overall metrics
  const metrics = useMemo(() => {
    if (!chartData.length) return null;
    const total = chartData[0]?.value || 0;
    const won = chartData[chartData.length - 1]?.value || 0;
    const totalValue = chartData.reduce((sum, item) => sum + (item.totalValue || 0), 0);
    return {
      totalLeads: total,
      wonDeals: won,
      overallConversion: total > 0 ? Math.round((won / total) * 100) : 0,
      totalPipelineValue: totalValue,
    };
  }, [chartData]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-modal border border-border">
          <p className="font-medium text-text-primary">{data.name}</p>
          <p className="text-sm text-text-secondary">
            Deals: <span className="font-medium text-text-primary">{data.value}</span>
          </p>
          <p className="text-sm text-text-secondary">
            Value: <span className="font-medium text-text-primary">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0,
              }).format(data.totalValue)}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <Skeleton width="40%" height="1.5rem" className="mb-6" />
        <Skeleton width="100%" height="300px" />
      </Card>
    );
  }

  return (
    <Card className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Sales Funnel</h3>
          <p className="text-sm text-text-secondary">Deal progression through pipeline stages</p>
        </div>
        {metrics && (
          <div className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full">
            <Award className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">{metrics.overallConversion}% Conversion</span>
          </div>
        )}
      </div>

      {/* Metrics Overview */}
      {metrics && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-blue-600 font-medium">Total Leads</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">{metrics.totalLeads}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-green-600" />
              <span className="text-xs text-green-600 font-medium">Won Deals</span>
            </div>
            <p className="text-2xl font-bold text-green-700">{metrics.wonDeals}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-600 font-medium">Pipeline Value</span>
            </div>
            <p className="text-2xl font-bold text-purple-700">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                notation: 'compact',
                maximumFractionDigits: 1,
              }).format(metrics.totalPipelineValue)}
            </p>
          </div>
        </div>
      )}

      {/* Funnel Chart */}
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 80, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F1F5F9' }} />
            <Bar
              dataKey="value"
              radius={[0, 6, 6, 0]}
              animationDuration={1000}
              label={{
                position: 'right',
                fill: '#64748B',
                fontSize: 12,
                formatter: (value) => `${value} deals`,
              }}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Conversion Rates */}
      {conversionRates.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-sm font-medium text-text-primary mb-4">Stage Conversion Rates</h4>
          <div className="flex flex-wrap gap-3">
            {conversionRates.map((rate, index) => (
              <motion.div
                key={`${rate.from}-${rate.to}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg"
              >
                <span className="text-xs text-text-secondary">{rate.from}</span>
                <div className="flex items-center">
                  <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${Math.min(rate.rate, 100)}%` }}
                    />
                  </div>
                  <span className="ml-2 text-xs font-semibold text-primary">{rate.rate}%</span>
                </div>
                <span className="text-xs text-text-secondary">{rate.to}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default FunnelChart;
