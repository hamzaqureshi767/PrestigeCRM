import { motion } from 'framer-motion';
import {
  UserPlus,
  Briefcase,
  CheckCircle,
  XCircle,
  RefreshCw,
  FileText,
  Mail,
  Phone,
  Calendar,
  MoreHorizontal,
} from 'lucide-react';
import Card from '../common/Card';
import Skeleton from '../common/Skeleton';

const activityIcons = {
  deal_created: Briefcase,
  deal_updated: RefreshCw,
  deal_won: CheckCircle,
  deal_lost: XCircle,
  deal_stage_changed: RefreshCw,
  contact_created: UserPlus,
  contact_updated: RefreshCw,
  task_created: FileText,
  task_completed: CheckCircle,
  note_added: FileText,
  email_sent: Mail,
  call_made: Phone,
  meeting_scheduled: Calendar,
  meeting_completed: CheckCircle,
  user_invited: UserPlus,
  user_joined: UserPlus,
};

const activityColors = {
  deal_created: 'bg-blue-100 text-blue-600',
  deal_updated: 'bg-slate-100 text-slate-600',
  deal_won: 'bg-green-100 text-green-600',
  deal_lost: 'bg-red-100 text-red-600',
  deal_stage_changed: 'bg-amber-100 text-amber-600',
  contact_created: 'bg-purple-100 text-purple-600',
  contact_updated: 'bg-slate-100 text-slate-600',
  task_created: 'bg-indigo-100 text-indigo-600',
  task_completed: 'bg-green-100 text-green-600',
  note_added: 'bg-gray-100 text-gray-600',
  email_sent: 'bg-cyan-100 text-cyan-600',
  call_made: 'bg-orange-100 text-orange-600',
  meeting_scheduled: 'bg-pink-100 text-pink-600',
  meeting_completed: 'bg-green-100 text-green-600',
  user_invited: 'bg-violet-100 text-violet-600',
  user_joined: 'bg-emerald-100 text-emerald-600',
};

const formatTimeAgo = (date) => {
  const now = new Date();
  const activityDate = new Date(date);
  const diffInSeconds = Math.floor((now - activityDate) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return activityDate.toLocaleDateString();
};

const ActivityFeed = ({ activities, isLoading }) => {
  if (isLoading) {
    return (
      <Card className="p-6">
        <Skeleton width="50%" height="1.5rem" className="mb-6" />
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-start gap-3">
              <Skeleton width="2rem" height="2rem" circle />
              <div className="flex-1">
                <Skeleton width="80%" height="0.875rem" className="mb-2" />
                <Skeleton width="40%" height="0.75rem" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary-hover font-medium">
          View all
        </button>
      </div>

      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <MoreHorizontal className="w-12 h-12 text-text-secondary mx-auto mb-3" />
            <p className="text-text-secondary">No recent activity</p>
          </div>
        ) : (
          activities?.map((activity, index) => {
            const Icon = activityIcons[activity.type] || MoreHorizontal;
            const colorClass = activityColors[activity.type] || 'bg-slate-100 text-slate-600';

            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">
                    <span className="font-medium">{activity.user?.name || 'Unknown'}</span>{' '}
                    {activity.description}
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {formatTimeAgo(activity.createdAt)}
                  </p>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </Card>
  );
};

export default ActivityFeed;
