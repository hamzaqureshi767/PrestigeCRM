import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../common/Card';
import Skeleton from '../common/Skeleton';

const StatCard = ({ title, value, change, changeLabel, icon: Icon, isLoading, format = 'number' }) => {
  const formatValue = (val) => {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(val);
    }
    if (format === 'percentage') {
      return `${val}%`;
    }
    return new Intl.NumberFormat('en-US').format(val);
  };

  const isPositive = change >= 0;

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Skeleton width="40%" height="0.875rem" />
          <Skeleton width="2.5rem" height="2.5rem" circle />
        </div>
        <Skeleton width="60%" height="2rem" className="mb-2" />
        <Skeleton width="30%" height="0.875rem" />
      </Card>
    );
  }

  return (
    <Card className="p-6 hoverable">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-text-primary mt-1"
          >
            {formatValue(value)}
          </motion.p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
              <span className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
                {isPositive ? '+' : ''}{change}%
              </span>
              {changeLabel && (
                <span className="text-sm text-text-secondary">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
