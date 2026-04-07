import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Calendar,
  FileText,
  MoreHorizontal,
  Clock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import Card from '../common/Card';
import Skeleton from '../common/Skeleton';
import Button from '../common/Button';

const taskTypeIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  follow_up: Clock,
  demo: FileText,
  proposal: FileText,
  other: MoreHorizontal,
};

const priorityColors = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-amber-100 text-amber-600',
  high: 'bg-red-100 text-red-600',
};

const TaskList = ({ tasks, isLoading }) => {
  if (isLoading) {
    return (
      <Card className="p-6">
        <Skeleton width="50%" height="1.5rem" className="mb-6" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <Skeleton width="1.5rem" height="1.5rem" />
              <div className="flex-1">
                <Skeleton width="70%" height="0.875rem" className="mb-1" />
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
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Tasks Due Today</h3>
          <p className="text-sm text-text-secondary mt-0.5">
            {tasks?.length || 0} tasks pending
          </p>
        </div>
        <Button variant="ghost" size="sm">
          View all
        </Button>
      </div>

      <div className="space-y-3">
        {tasks?.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
            <p className="text-text-secondary">All caught up!</p>
            <p className="text-sm text-text-secondary mt-1">No tasks due today</p>
          </div>
        ) : (
          tasks?.map((task, index) => {
            const Icon = taskTypeIcons[task.type] || MoreHorizontal;
            const priorityColor = priorityColors[task.priority] || priorityColors.medium;

            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group"
              >
                <button className="mt-0.5 w-5 h-5 rounded border-2 border-border hover:border-primary hover:bg-primary/10 transition-colors flex-shrink-0" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                        {task.title}
                      </p>
                      {task.deal && (
                        <p className="text-xs text-text-secondary mt-0.5">
                          Deal: {task.deal.title}
                        </p>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor}`}>
                      {task.priority}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1 text-xs text-text-secondary">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="capitalize">{task.type.replace('_', ' ')}</span>
                    </div>
                    {task.assignedTo && (
                      <div className="flex items-center gap-1">
                        <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                          {task.assignedTo.name?.charAt(0) || 'U'}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {tasks?.length > 0 && (
        <Button variant="secondary" className="w-full mt-4">
          <AlertCircle className="w-4 h-4 mr-2" />
          Add New Task
        </Button>
      )}
    </Card>
  );
};

export default TaskList;
