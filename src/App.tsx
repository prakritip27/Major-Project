import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { DeploySection } from './components/DeploySection';
import { Monitoring } from './components/Monitoring';
import { Terminal } from './components/Terminal';
import { LayoutDashboard, GitBranch, Activity, Zap, LogOut } from 'lucide-react';

type Tab = 'dashboard' | 'deploy' | 'monitoring' | 'terminal';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSignedIn] = useState(true);

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'deploy':
        return <DeploySection />;
      case 'monitoring':
        return <Monitoring />;
      case 'terminal':
        return <Terminal />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-2 rounded-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-white">DevOps Portal</h1>
              </div>

              <div className="hidden md:flex items-center space-x-1">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition duration-200 ${
                    activeTab === 'dashboard'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('deploy')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition duration-200 ${
                    activeTab === 'deploy'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <GitBranch className="w-4 h-4" />
                  <span>Deploy</span>
                </button>

                <button
                  onClick={() => setActiveTab('monitoring')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition duration-200 ${
                    activeTab === 'monitoring'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <Activity className="w-4 h-4" />
                  <span>Monitoring</span>
                </button>

                <button
                  onClick={() => setActiveTab('terminal')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition duration-200 ${
                    activeTab === 'terminal'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Terminal</span>
                </button>
              </div>
            </div>

            <button className="flex items-center space-x-2 px-4 py-2 text-gray-400 hover:text-white transition duration-200">
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
