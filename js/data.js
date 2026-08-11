// js/data.js
// Mock data for the SaaS Dashboard

const dashboardData = {
    users: 12540,
    revenue: 85240,
    orders: 1245,
    conversionRate: 6.8
};

const users = [
    { name: "Mayank", email: "mayank@example.com", plan: "Pro", status: "Active", joined: "Aug 10" },
    { name: "Rahul", email: "rahul@example.com", plan: "Basic", status: "Active", joined: "Aug 9" },
    { name: "Priya", email: "priya@example.com", plan: "Pro", status: "Inactive", joined: "Aug 8" },
    { name: "Aman", email: "aman@test.com", plan: "Enterprise", status: "Active", joined: "Aug 7" },
    { name: "Neha", email: "neha@demo.com", plan: "Basic", status: "Active", joined: "Aug 5" },
    { name: "Rohit", email: "rohit@example.com", plan: "Pro", status: "Inactive", joined: "Aug 4" },
    { name: "Sneha", email: "sneha@company.com", plan: "Basic", status: "Active", joined: "Aug 2" },
];

const recentActivity = [
    { title: "New user registered", time: "5 min ago", icon: "user-plus" },
    { title: "Payment received", time: "15 min ago", icon: "dollar-sign" },
    { title: "Report generated", time: "30 min ago", icon: "file-text" },
    { title: "Subscription upgraded", time: "1 hour ago", icon: "zap" },
    { title: "System update completed", time: "3 hours ago", icon: "server" },
];

const transactions = [
    { customer: "Rahul", amount: "₹4,500", status: "Completed", date: "Aug 10" },
    { customer: "Priya", amount: "₹2,800", status: "Pending", date: "Aug 10" },
    { customer: "Aman", amount: "₹6,200", status: "Completed", date: "Aug 9" },
    { customer: "Neha", amount: "₹1,500", status: "Completed", date: "Aug 8" },
    { customer: "Rohit", amount: "₹3,100", status: "Inactive", date: "Aug 7" },
];

const reportsList = [
    { id: "revenue", title: "Revenue Report", description: "Monthly breakdown of revenue and expenses.", date: "Aug 10, 2026" },
    { id: "users", title: "User Report", description: "Detailed analysis of user growth and churn.", date: "Aug 9, 2026" },
    { id: "performance", title: "Performance Report", description: "System metrics and conversion statistics.", date: "Aug 8, 2026" },
    { id: "marketing", title: "Marketing Report", description: "Campaign performance and ROI.", date: "Aug 5, 2026" },
];

// Data for Chart.js
const chartData = {
    revenue: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        data: [35000, 42000, 38000, 52000, 61000, 59000, 72000, 85240]
    },
    trafficSources: {
        labels: ['Organic Search', 'Direct', 'Social Media', 'Referral'],
        data: [45, 25, 20, 10]
    },
    userGrowth: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [150, 230, 380, 490]
    }
};
