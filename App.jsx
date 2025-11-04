import React, { useState, useEffect, useCallback } from 'react';
import { LayoutDashboard, Users, FileText, Settings, LogOut, ChevronRight, TrendingUp, DollarSign } from 'lucide-react';

// --- MOCK DATA ---
const initialInsightsData = {
  totalUsers: 12450,
  activeProjects: 42,
  revenueLastMonth: 1250000,
  growthRate: 18.5,
  recentActivity: [
    { id: 1, user: 'Jana Doe', action: 'Created new report', time: '10 minutes ago' },
    { id: 2, user: 'Alex Smith', action: 'Updated Sales figures', time: '1 hour ago' },
    { id: 3, user: 'Chris Lee', action: 'Archived project Alpha', time: '2 hours ago' },
    { id: 4, user: 'Pat Ryan', action: 'Logged in', time: '3 hours ago' },
  ],
  monthlySales: [
    { month: 'Jan', value: 300 }, { month: 'Feb', value: 450 }, { month: 'Mar', value: 600 },
    { month: 'Apr', value: 550 }, { month: 'May', value: 700 }, { month: 'Jun', value: 850 },
  ],
};

// --- REUSABLE COMPONENTS ---

/**
 * Reusable card to display a single statistical metric.
 */
const StatCard = ({ title, value, icon: Icon, unit = '', className = '' }) => (
  <div className={`p-5 bg-white shadow-lg rounded-xl border border-gray-200 transition duration-300 hover:shadow-xl ${className}`}>
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <div className="p-2 bg-indigo-100 rounded-full text-indigo-600">
        <Icon className="w-5 h-5" />
      </div>
    </div>
    <div className="mt-4">
      <p className="text-3xl font-bold text-gray-900">
        {unit}{value.toLocaleString()}
      </p>
    </div>
  </div>
);

/**
 * Simple mock bar chart using flexbox for visualization.
 */
const MockBarChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">{title}</h3>
      <div className="flex-grow flex items-end h-full">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center flex-1 mx-1 h-full">
            <div
              className="w-full bg-indigo-500 rounded-t-lg transition-all duration-700 ease-out hover:bg-indigo-600"
              style={{ height: `${(item.value / maxValue) * 80 + 10}%` }} // Min height 10%
              title={`${item.month}: $${item.value}K`}
            ></div>
            <p className="mt-2 text-xs text-gray-600">{item.month}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- PAGE COMPONENTS ---

/**
 * Main Dashboard View
 */
const DashboardPage = ({ data }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-extrabold text-gray-900">Platform Overview</h2>

    {/* Stat Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Users"
        value={data.totalUsers}
        icon={Users}
        className="col-span-1"
      />
      <StatCard
        title="Projects Active"
        value={data.activeProjects}
        icon={FileText}
        className="col-span-1"
      />
      <StatCard
        title="Monthly Revenue"
        value={data.revenueLastMonth / 1000}
        icon={DollarSign}
        unit="$"
        className="col-span-1"
      />
      <StatCard
        title="YTD Growth"
        value={data.growthRate}
        icon={TrendingUp}
        unit="%"
        className="col-span-1"
      />
    </div>

    {/* Charts and Activity */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sales Chart (2/3 width) */}
      <div className="lg:col-span-2">
        <MockBarChart data={data.monthlySales} title="Six-Month Sales Performance (in Thousands)" />
      </div>

      {/* Recent Activity (1/3 width) */}
      <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <ul className="space-y-4">
          {data.recentActivity.map((activity) => (
            <li key={activity.id} className="flex items-start space-x-3 pb-3 border-b last:border-b-0 last:pb-0">
              <div className="flex-shrink-0 pt-1">
                <Users className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                <p className="text-xs text-gray-600">{activity.action}</p>
                <span className="text-xs text-indigo-500 font-medium">{activity.time}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

/**
 * Reports View (Placeholder)
 */
const ReportsPage = () => (
  <div className="p-10 bg-white rounded-xl shadow-lg border border-gray-200">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Reports Center</h2>
    <p className="text-gray-600">
      This area will contain detailed, filterable reports and analytics data. This is where users would download quarterly statements or deep-dive into specific metrics.
    </p>
    <div className="mt-6 p-4 bg-gray-50 border border-dashed border-gray-300 rounded-lg">
      <p className="text-sm font-medium text-gray-500">Feature Placeholder: Dynamic Report Generation</p>
    </div>
  </div>
);

/**
 * Settings View (Placeholder)
 */
const SettingsPage = () => (
  <div className="p-10 bg-white rounded-xl shadow-lg border border-gray-200">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">User Settings</h2>
    <p className="text-gray-600">
      Manage user profile, API keys, notification preferences, and security settings here.
    </p>
  </div>
);


// --- LAYOUT COMPONENTS ---

/**
 * Sidebar Navigation Component
 */
const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
    { name: 'Reports', icon: FileText, page: 'reports' },
    { name: 'Users', icon: Users, page: 'users' },
    { name: 'Settings', icon: Settings, page: 'settings' },
  ];

  return (
    <div className="h-full w-64 bg-gray-900 flex flex-col fixed inset-y-0 left-0 z-30 transition-transform duration-300 ease-in-out transform -translate-x-full md:translate-x-0">
      {/* Logo/Title Area */}
      <div className="flex items-center justify-center h-16 border-b border-gray-800 px-4">
        <span className="text-xl font-bold text-white tracking-wider">MyCox Insights</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setCurrentPage(item.page)}
            className={`w-full flex items-center p-3 rounded-lg transition duration-150 ease-in-out ${
              currentPage === item.page
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-gray-800">
        <button className="w-full flex items-center p-3 text-red-400 hover:bg-gray-800 rounded-lg transition duration-150 ease-in-out">
          <LogOut className="w-5 h-5 mr-3" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

/**
 * Header Component
 */
const Header = ({ title }) => (
  <header className="fixed top-0 left-0 md:left-64 right-0 z-20 h-16 bg-white shadow-md flex items-center justify-between px-6 transition-all duration-300">
    <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
    <div className="flex items-center space-x-3">
      <div className="text-sm font-medium text-gray-700">Welcome, Administrator</div>
      <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:bg-indigo-600 transition">
        AD
      </div>
    </div>
  </header>
);


/**
 * Main Application Component
 */
const App = () => {
  // Simple client-side routing state
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [data, setData] = useState(initialInsightsData);
  const [headerTitle, setHeaderTitle] = useState('Dashboard');

  // Simple logic to update the header title based on the current page
  useEffect(() => {
    switch (currentPage) {
      case 'dashboard':
        setHeaderTitle('Insights Dashboard');
        break;
      case 'reports':
        setHeaderTitle('Reports Center');
        break;
      case 'users':
        setHeaderTitle('User Management');
        break;
      case 'settings':
        setHeaderTitle('Application Settings');
        break;
      default:
        setHeaderTitle('404 Not Found');
    }
  }, [currentPage]);

  // Content rendering based on the current page state (simulating Next.js/React Router)
  const renderContent = useCallback(() => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage data={data} />;
      case 'reports':
        return <ReportsPage />;
      case 'users':
        return (
          <div className="p-10 bg-white rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">User Management</h2>
            <p className="text-gray-600">
              This page would list all users, allow for role changes, and handle user creation/deletion.
            </p>
          </div>
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <div className="text-center p-20">
            <h1 className="text-5xl font-bold text-red-600">404</h1>
            <p className="text-xl text-gray-600 mt-2">Page Not Found</p>
          </div>
        );
    }
  }, [currentPage, data]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for MD+ screens */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 pt-16 transition-all duration-300">
        <Header title={headerTitle} />
        
        {/* Page Content with padding to clear the fixed header */}
        <main className="p-6 md:p-8 lg:p-10 mt-2">
          {renderContent()}
        </main>

        {/* Floating Mobile Menu Button */}
        <button 
            className="fixed bottom-4 right-4 md:hidden z-40 p-3 bg-indigo-600 text-white rounded-full shadow-lg transition duration-150 hover:bg-indigo-700"
            onClick={() => { /* In a real app, this would toggle a mobile sidebar overlay */ console.log('Mobile menu toggle'); }}
        >
            <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default App;
