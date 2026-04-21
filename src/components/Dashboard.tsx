import { useState, useEffect } from 'react';
import { Activity, AlertCircle, CheckCircle, Clock, Server, Database } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ClusterStats {
  totalPods: number;
  runningPods: number;
  pendingPods: number;
  failedPods: number;
}

interface ContainerMetric {
  timestamp: string;
  running: number;
  pending: number;
  failed: number;
}

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    running: 'bg-green-900/30 text-green-400 border border-green-700',
    pending: 'bg-yellow-900/30 text-yellow-400 border border-yellow-700',
    failed: 'bg-red-900/30 text-red-400 border border-red-700',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status as keyof typeof styles] || styles.pending}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export function Dashboard() {
  const [stats, setStats] = useState<ClusterStats>({
    totalPods: 42,
    runningPods: 38,
    pendingPods: 3,
    failedPods: 1,
  });

  const [metricsData] = useState<ContainerMetric[]>([
    { timestamp: '00:00', running: 35, pending: 5, failed: 2 },
    { timestamp: '04:00', running: 37, pending: 3, failed: 2 },
    { timestamp: '08:00', running: 38, pending: 2, failed: 2 },
    { timestamp: '12:00', running: 40, pending: 1, failed: 1 },
    { timestamp: '16:00', running: 38, pending: 3, failed: 1 },
    { timestamp: '20:00', running: 38, pending: 3, failed: 1 },
    { timestamp: '24:00', running: 38, pending: 3, failed: 1 },
  ]);

  const pieData = [
    { name: 'Running', value: stats.runningPods, fill: '#10b981' },
    { name: 'Pending', value: stats.pendingPods, fill: '#f59e0b' },
    { name: 'Failed', value: stats.failedPods, fill: '#ef4444' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        runningPods: Math.max(30, prev.runningPods + Math.floor(Math.random() * 5 - 2)),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ icon: Icon, label, value, subtext, bgColor }: { icon: React.ReactNode; label: string; value: number; subtext: string; bgColor: string }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm font-medium mb-2">{label}</p>
          <p className="text-4xl font-bold text-white mb-1">{value}</p>
          <p className="text-gray-500 text-xs">{subtext}</p>
        </div>
        <div className={`${bgColor} p-3 rounded-lg`}>
          {Icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Real-time cluster monitoring and pod health overview</p>
        </div>
        <div className="flex items-center space-x-2 bg-green-900/20 border border-green-700 px-4 py-2 rounded-lg">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm font-medium">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Server className="w-6 h-6 text-blue-400" />}
          label="Total Pods"
          value={stats.totalPods}
          subtext="Across all namespaces"
          bgColor="bg-blue-900/20"
        />
        <StatCard
          icon={<CheckCircle className="w-6 h-6 text-green-400" />}
          label="Running"
          value={stats.runningPods}
          subtext={`${Math.round((stats.runningPods / stats.totalPods) * 100)}% healthy`}
          bgColor="bg-green-900/20"
        />
        <StatCard
          icon={<Clock className="w-6 h-6 text-yellow-400" />}
          label="Pending"
          value={stats.pendingPods}
          subtext="Initializing"
          bgColor="bg-yellow-900/20"
        />
        <StatCard
          icon={<AlertCircle className="w-6 h-6 text-red-400" />}
          label="Failed"
          value={stats.failedPods}
          subtext="Requires attention"
          bgColor="bg-red-900/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" />
              Pod Status Timeline
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metricsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="timestamp" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Line type="monotone" dataKey="running" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="pending" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            Pod Distribution
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">{item.name}</span>
                <span className="text-white font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">Resource Utilization</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={metricsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="timestamp" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Bar dataKey="running" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
