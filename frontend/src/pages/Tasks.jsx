import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  Calendar,
  Phone,
  Mail,
  Users,
  FileText,
  MoreHorizontal,
  LayoutGrid,
  List,
  Trash2,
  Edit,
  Play,
} from 'lucide-react';
import {
  fetchTasks,
  fetchTaskStats,
  completeTask,
  deleteTask,
  setFilters,
  clearFilters,
} from '../store/slices/tasksSlice';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import TaskModal from '../components/tasks/TaskModal';
import TaskDetail from '../components/tasks/TaskDetail';

const taskTypes = [
  { id: 'call', label: 'Call', icon: Phone, color: 'bg-blue-100 text-blue-700' },
  { id: 'email', label: 'Email', icon: Mail, color: 'bg-green-100 text-green-700' },
  { id: 'meeting', label: 'Meeting', icon: Users, color: 'bg-purple-100 text-purple-700' },
  { id: 'demo', label: 'Demo', icon: Play, color: 'bg-amber-100 text-amber-700' },
  { id: 'follow_up', label: 'Follow-up', icon: FileText, color: 'bg-slate-100 text-slate-700' },
];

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

const Tasks = () => {
  const dispatch = useDispatch();
  const { tasks, stats, isLoading, filters } = useSelector((state) => state.tasks);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [dropdownOpen, setDropdownOpen] = useState(null);

  useEffect(() => {
    dispatch(fetchTasks(filters));
    dispatch(fetchTaskStats());
  }, [dispatch, filters]);

  const handleComplete = async (id) => {
    await dispatch(completeTask(id));
    dispatch(fetchTaskStats());
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await dispatch(deleteTask(id));
      dispatch(fetchTaskStats());
    }
    setDropdownOpen(null);
  };

  const handleAddNew = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
    setDropdownOpen(null);
  };

  const handleView = (task) => {
    setViewingTask(task);
    setDropdownOpen(null);
  };

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const handleStatusFilter = (status) => {
    dispatch(setFilters({ status: status === filters.status ? '' : status }));
  };

  const handlePriorityFilter = (priority) => {
    dispatch(setFilters({ priority: priority === filters.priority ? '' : priority }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dueDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: `${Math.abs(diffDays)}d overdue`, color: 'text-red-500' };
    if (diffDays === 0) return { text: 'Today', color: 'text-amber-600' };
    if (diffDays === 1) return { text: 'Tomorrow', color: 'text-blue-600' };
    return { text: date.toLocaleDateString(), color: 'text-text-secondary' };
  };

  const getTaskTypeIcon = (type) => {
    const taskType = taskTypes.find(t => t.id === type);
    return taskType?.icon || FileText;
  };

  const getTaskTypeColor = (type) => {
    const taskType = taskTypes.find(t => t.id === type);
    return taskType?.color || 'bg-slate-100 text-slate-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Tasks</h1>
          <p className="text-text-secondary mt-1">Manage your to-do list and activities</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Due Today</p>
              <p className="text-2xl font-bold text-text-primary">{stats.dueToday}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Overdue</p>
              <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Circle className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Pending</p>
              <p className="text-2xl font-bold text-text-primary">{stats.pending + stats.inProgress}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Completed</p>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm
                       placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-text-secondary" />
          {/* Status filters */}
          {['pending', 'in_progress', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => handleStatusFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                ${filters.status === status 
                  ? statusColors[status] 
                  : 'bg-slate-100 text-text-secondary hover:bg-slate-200'
                }`}
            >
              {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
          {/* Priority filter */}
          <select
            value={filters.priority}
            onChange={(e) => handlePriorityFilter(e.target.value)}
            className="px-3 py-1.5 bg-white border border-border rounded-full text-xs font-medium
                       text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                       focus:border-primary transition-all"
          >
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          {(filters.status || filters.priority || filters.search) && (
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
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('board')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'board' ? 'bg-primary-light text-primary' : 'text-text-secondary hover:bg-slate-100'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tasks List */}
      {isLoading ? (
        <div className="text-center py-12 text-text-secondary">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-12 text-text-secondary">
          No tasks found. Add your first task to get started.
        </div>
      ) : (
        <Card>
          <div className="divide-y divide-border">
            {tasks.map((task) => {
              const TaskIcon = getTaskTypeIcon(task.type);
              const dateInfo = formatDate(task.dueDate);
              const isOverdue = dateInfo.text?.includes('overdue');
              
              return (
                <motion.div
                  key={task._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-4 hover:bg-slate-50 transition-colors group
                    ${task.status === 'completed' ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <button
                      onClick={() => task.status !== 'completed' && handleComplete(task._id)}
                      className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                        ${task.status === 'completed' 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-slate-300 hover:border-primary'
                        }`}
                    >
                      {task.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTaskTypeColor(task.type)}`}>
                              <TaskIcon className="w-3 h-3 inline mr-1" />
                              {taskTypes.find(t => t.id === task.type)?.label || task.type}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${priorityColors[task.priority]}`}>
                              {task.priority}
                            </span>
                            {isOverdue && (
                              <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                                Overdue
                              </span>
                            )}
                          </div>
                          <h4 
                            className={`font-medium text-text-primary cursor-pointer hover:text-primary
                              ${task.status === 'completed' ? 'line-through' : ''}`}
                            onClick={() => handleView(task)}
                          >
                            {task.title}
                          </h4>
                          {task.description && (
                            <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                              {task.description}
                            </p>
                          )}
                          {task.relatedTo && (
                            <p className="text-xs text-text-secondary mt-2">
                              Related to: <span className="text-primary">{task.relatedTo.name}</span>
                            </p>
                          )}
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm">
                          <div className={`flex items-center gap-1 ${dateInfo.color}`}>
                            <Calendar className="w-4 h-4" />
                            {dateInfo.text}
                          </div>
                          
                          {/* Actions */}
                          <div className="relative">
                            <button
                              onClick={() => setDropdownOpen(dropdownOpen === task._id ? null : task._id)}
                              className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-slate-100 rounded transition-colors"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                            <AnimatePresence>
                              {dropdownOpen === task._id && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 10 }}
                                  className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-modal border border-border py-1 z-10"
                                >
                                  {task.status !== 'completed' && (
                                    <button
                                      onClick={() => handleComplete(task._id)}
                                      className="w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-green-50 flex items-center gap-2"
                                    >
                                      <CheckCircle2 className="w-4 h-4" />
                                      Complete
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleEdit(task)}
                                    className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-slate-50 flex items-center gap-2"
                                  >
                                    <Edit className="w-4 h-4" />
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleDelete(task._id)}
                                    className="w-full px-4 py-2 text-left text-sm text-danger hover:bg-red-50 flex items-center gap-2"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Delete
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={selectedTask}
      />

      {/* Task Detail View */}
      <TaskDetail
        isOpen={!!viewingTask}
        onClose={() => setViewingTask(null)}
        task={viewingTask}
        onEdit={handleEdit}
        onComplete={handleComplete}
      />
    </div>
  );
};

export default Tasks;
