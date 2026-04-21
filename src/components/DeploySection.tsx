import { useState } from 'react';
import { GitBranch, Upload, AlertCircle } from 'lucide-react';

interface Deployment {
  id: string;
  repoUrl: string;
  status: 'pending' | 'building' | 'deployed' | 'failed';
  timestamp: string;
  branch: string;
}

export function DeploySection() {
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [deployments, setDeployments] = useState<Deployment[]>([
    {
      id: '1',
      repoUrl: 'https://github.com/example/app1',
      status: 'deployed',
      timestamp: '2024-02-06 10:30',
      branch: 'main',
    },
    {
      id: '2',
      repoUrl: 'https://github.com/example/app2',
      status: 'building',
      timestamp: '2024-02-06 10:15',
      branch: 'develop',
    },
  ]);

  const handleDeploy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;

    const newDeployment: Deployment = {
      id: Date.now().toString(),
      repoUrl,
      status: 'pending',
      timestamp: new Date().toLocaleString(),
      branch,
    };

    setDeployments([newDeployment, ...deployments]);
    setRepoUrl('');
    setBranch('main');
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-blue-900/30 text-blue-400 border-blue-700',
      building: 'bg-yellow-900/30 text-yellow-400 border-yellow-700',
      deployed: 'bg-green-900/30 text-green-400 border-green-700',
      failed: 'bg-red-900/30 text-red-400 border-red-700',
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Deploy</h1>
        <p className="text-gray-400">Deploy applications from GitHub repositories</p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">New Deployment</h2>
        <form onSubmit={handleDeploy} className="space-y-6">
          <div>
            <label htmlFor="repo" className="block text-sm font-medium text-gray-300 mb-2">
              GitHub Repository URL
            </label>
            <input
              id="repo"
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/username/repository"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="branch" className="block text-sm font-medium text-gray-300 mb-2">
                Branch
              </label>
              <input
                id="branch"
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition duration-200"
              >
                <Upload className="w-5 h-5" />
                <span>Deploy Now</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">Deployment History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-300">Repository</th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-300">Branch</th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-300">Status</th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-300">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {deployments.map((deployment) => (
                <tr key={deployment.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition duration-150">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <GitBranch className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">{deployment.repoUrl}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{deployment.branch}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(deployment.status)}`}>
                      {deployment.status.charAt(0).toUpperCase() + deployment.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-sm">{deployment.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
