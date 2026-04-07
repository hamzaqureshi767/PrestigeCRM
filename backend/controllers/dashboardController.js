const Deal = require('../models/Deal');
const Activity = require('../models/Activity');
const Task = require('../models/Task');
const User = require('../models/User');

// Get dashboard overview stats
exports.getOverview = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const { period = 'month' } = req.query;

    // Calculate date range
    const now = new Date();
    let startDate;
    
    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'quarter':
        startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // Get total revenue (closed won deals)
    const revenueData = await Deal.aggregate([
      {
        $match: {
          organizationId: organizationId,
          stage: 'closed_won',
          actualCloseDate: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$value' },
          dealsCount: { $sum: 1 },
        },
      },
    ]);

    const totalRevenue = revenueData[0]?.totalRevenue || 0;
    const closedDeals = revenueData[0]?.dealsCount || 0;

    // Get previous period for comparison
    const previousPeriodStart = new Date(startDate);
    const previousPeriodEnd = new Date(startDate);
    
    if (period === 'month') {
      previousPeriodStart.setMonth(previousPeriodStart.getMonth() - 1);
      previousPeriodEnd.setDate(0);
    } else if (period === 'week') {
      previousPeriodStart.setDate(previousPeriodStart.getDate() - 7);
      previousPeriodEnd.setDate(previousPeriodEnd.getDate() - 1);
    }

    const previousRevenueData = await Deal.aggregate([
      {
        $match: {
          organizationId: organizationId,
          stage: 'closed_won',
          actualCloseDate: { $gte: previousPeriodStart, $lt: startDate },
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$value' },
        },
      },
    ]);

    const previousRevenue = previousRevenueData[0]?.totalRevenue || 0;
    const revenueChange = previousRevenue > 0 
      ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 
      : 0;

    // Get total deals count
    const totalDeals = await Deal.countDocuments({
      organizationId: organizationId,
      isActive: true,
    });

    // Get open deals count
    const openDeals = await Deal.countDocuments({
      organizationId: organizationId,
      stage: { $nin: ['closed_won', 'closed_lost'] },
      isActive: true,
    });

    // Get weighted pipeline value
    const pipelineData = await Deal.aggregate([
      {
        $match: {
          organizationId: organizationId,
          stage: { $nin: ['closed_won', 'closed_lost'] },
          isActive: true,
        },
      },
      {
        $group: {
          _id: null,
          totalValue: { $sum: '$value' },
          weightedValue: { $sum: { $multiply: ['$value', { $divide: ['$probability', 100] }] } },
        },
      },
    ]);

    const pipelineValue = pipelineData[0]?.weightedValue || 0;

    // Get conversion rate
    const totalClosedDeals = await Deal.countDocuments({
      organizationId: organizationId,
      stage: { $in: ['closed_won', 'closed_lost'] },
    });

    const conversionRate = totalClosedDeals > 0 
      ? (closedDeals / totalClosedDeals) * 100 
      : 0;

    // Get tasks due today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasksDueToday = await Task.countDocuments({
      organizationId: organizationId,
      dueDate: { $gte: today, $lt: tomorrow },
      status: { $ne: 'completed' },
    });

    res.json({
      success: true,
      data: {
        totalRevenue,
        revenueChange: Math.round(revenueChange * 100) / 100,
        closedDeals,
        totalDeals,
        openDeals,
        pipelineValue: Math.round(pipelineValue),
        conversionRate: Math.round(conversionRate * 100) / 100,
        tasksDueToday,
        period,
      },
    });
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get funnel data (deals by stage)
exports.getFunnelData = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    const funnelData = await Deal.aggregate([
      {
        $match: {
          organizationId: organizationId,
          isActive: true,
        },
      },
      {
        $group: {
          _id: '$stage',
          count: { $sum: 1 },
          value: { $sum: '$value' },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    // Define stage order and names
    const stageConfig = {
      lead: { name: 'Lead', order: 1, color: '#94A3B8' },
      qualified: { name: 'Qualified', order: 2, color: '#3B82F6' },
      proposal: { name: 'Proposal', order: 3, color: '#8B5CF6' },
      negotiation: { name: 'Negotiation', order: 4, color: '#F59E0B' },
      closed_won: { name: 'Closed Won', order: 5, color: '#10B981' },
      closed_lost: { name: 'Closed Lost', order: 6, color: '#EF4444' },
    };

    // Format funnel data
    const formattedFunnel = Object.keys(stageConfig).map((stage) => {
      const stageData = funnelData.find((item) => item._id === stage);
      return {
        stage: stageConfig[stage].name,
        stageKey: stage,
        count: stageData?.count || 0,
        value: stageData?.value || 0,
        color: stageConfig[stage].color,
        order: stageConfig[stage].order,
      };
    }).sort((a, b) => a.order - b.order);

    res.json({
      success: true,
      data: formattedFunnel,
    });
  } catch (error) {
    console.error('Get funnel data error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get recent activity
exports.getRecentActivity = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const { limit = 10 } = req.query;

    const activities = await Activity.find({ organizationId })
      .populate('userId', 'firstName lastName avatar')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    // Format activities
    const formattedActivities = activities.map((activity) => ({
      id: activity._id,
      type: activity.type,
      description: activity.description,
      user: activity.userId ? {
        id: activity.userId._id,
        name: `${activity.userId.firstName} ${activity.userId.lastName}`,
        avatar: activity.userId.avatar,
      } : null,
      createdAt: activity.createdAt,
    }));

    res.json({
      success: true,
      data: formattedActivities,
    });
  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get tasks due
exports.getTasksDue = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const { userId } = req.query;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const query = {
      organizationId: organizationId,
      dueDate: { $gte: today, $lt: tomorrow },
      status: { $ne: 'completed' },
    };

    if (userId) {
      query.assignedTo = userId;
    }

    const tasks = await Task.find(query)
      .populate('assignedTo', 'firstName lastName avatar')
      .populate('dealId', 'title')
      .sort({ priority: -1, dueDate: 1 })
      .limit(10);

    // Format tasks
    const formattedTasks = tasks.map((task) => ({
      id: task._id,
      title: task.title,
      type: task.type,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
      assignedTo: task.assignedTo ? {
        id: task.assignedTo._id,
        name: `${task.assignedTo.firstName} ${task.assignedTo.lastName}`,
        avatar: task.assignedTo.avatar,
      } : null,
      deal: task.dealId ? {
        id: task.dealId._id,
        title: task.dealId.title,
      } : null,
    }));

    res.json({
      success: true,
      data: formattedTasks,
    });
  } catch (error) {
    console.error('Get tasks due error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get leaderboard (top sales reps)
exports.getLeaderboard = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const { period = 'month' } = req.query;

    // Calculate date range
    const now = new Date();
    let startDate;
    
    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'quarter':
        startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const leaderboard = await Deal.aggregate([
      {
        $match: {
          organizationId: organizationId,
          stage: 'closed_won',
          actualCloseDate: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: '$assignedTo',
          totalRevenue: { $sum: '$value' },
          dealsClosed: { $sum: 1 },
        },
      },
      {
        $sort: { totalRevenue: -1 },
      },
      {
        $limit: 5,
      },
    ]);

    // Populate user details
    const populatedLeaderboard = await Promise.all(
      leaderboard.map(async (item) => {
        const user = await User.findById(item._id).select('firstName lastName avatar');
        return {
          userId: item._id,
          name: user ? `${user.firstName} ${user.lastName}` : 'Unknown',
          avatar: user?.avatar,
          totalRevenue: item.totalRevenue,
          dealsClosed: item.dealsClosed,
        };
      })
    );

    res.json({
      success: true,
      data: populatedLeaderboard,
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};
