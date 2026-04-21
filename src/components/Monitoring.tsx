import { useState } from 'react';
import { Container, Cpu, HardDrive, Zap } from 'lucide-react';

interface Container {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'restarting';
  image: string;
  cpuUsage: number;
  memoryUsage: number;
  uptime: string;
}

export function Monitoring() {
  const [containers] = useState<Container[]>([
    {
      id: '1',
      name: 'web-server',
      status: 'running',
      image: 'nginx:latest',
      cpuUsage: 12.5,
      memoryUsage: 256,
      uptime: '7d 23h',
    },
    {
      id: '2',
      name: 'api-backend',
      status: 'running',
      image: 'node:18-alpine',
      cpuUsage: 8.3,
      memoryUsage: 512,
      uptime: '2d 5h',
    },
    {
      id: '3',
      name: 'database',
      status: 'running',
      image: 'postgres:15',
      cpuUsage: 22.1,
      memoryUsage: 1024,
      uptime: '45d 2h',
    },
    {
      id: '4',
      name: 'cache-service',
      status: 'running',
      image: 'redis:7-alpine',
      cpuUsage: 5.2,
      memoryUsage: 128,
      uptime: '30d 14h',
    },
  ]);

  const getStatusColor = (status: string) => {
    const colors = {
      running: 'bg-green-900/30 text-green-400 border-green-700',
      stopped: 'bg-red-900/30 text-red-400 border-red-700',
      restarting: 'bg-yellow-900/30 text-yellow-400 border-yellow-700',
    };
    return colors[status as keyof typeof colors] || colors.stopped;
  };

  const ResourceBar = ({ value, max, label }: { value: number; max: number; label: string }) => {
    const percentage = (value / max) * 100;
    return (
      <div className="space-y-1">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400">{label}</span>
          <span className="text-gray-300">{percentage.toFixed(1)}%</span>
        </div>
        <div className="bg-gray-700 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${percentage > 80 ? 'bg-red-500' : percentage > 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Monitoring</h1>
        <p className="text-gray-400">Container and service health monitoring</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {containers.map((container) => (
          <div key={container.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Container className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-bold text-white">{container.name}</h3>
                </div>
                <p className="text-sm text-gray-400">{container.image}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(container.status)}`}>
                {container.status.charAt(0).toUpperCase() + container.status.slice(1)}
              </span>
            </div>

            <div className="bg-gray-700/50 rounded-lg p-4 space-y-4 mb-4">
              <ResourceBar value={container.cpuUsage} max={100} label="CPU Usage" />
              <ResourceBar value={container.memoryUsage} max={2048} label="Memory (MB)" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2 text-gray-300">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>{container.cpuUsage}% CPU</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <HardDrive className="w-4 h-4 text-blue-400" />
                <span>{container.memoryUsage} MB</span>
              </div>
              <div className="col-span-2 flex items-center space-x-2 text-gray-300">
                <Cpu className="w-4 h-4 text-green-400" />
                <span>Uptime: {container.uptime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">System Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total CPU</span>
              <span className="text-white font-semibold">47.1%</span>
            </div>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-yellow-500 h-full rounded-full" style={{ width: '47.1%' }} />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Memory</span>
              <span className="text-white font-semibold">1.9 GB / 8 GB</span>
            </div>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-green-500 h-full rounded-full" style={{ width: '23.75%' }} />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Disk Space</span>
              <span className="text-white font-semibold">156 GB / 250 GB</span>
            </div>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-blue-500 h-full rounded-full" style={{ width: '62.4%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
