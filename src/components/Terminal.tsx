import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, X, Copy } from 'lucide-react';

interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export function Terminal() {
  const [logs, setLogs] = useState<LogEntry[]>([
    { timestamp: '10:30:45', message: 'Building Docker image...', type: 'info' },
    { timestamp: '10:30:50', message: 'Step 1/10 : FROM node:18-alpine', type: 'info' },
    { timestamp: '10:31:05', message: 'Step 2/10 : WORKDIR /app', type: 'info' },
    { timestamp: '10:31:15', message: 'Step 3/10 : COPY package*.json ./', type: 'info' },
    { timestamp: '10:31:25', message: 'Step 4/10 : RUN npm install --production', type: 'info' },
    { timestamp: '10:32:10', message: 'Successfully installed 156 packages', type: 'success' },
    { timestamp: '10:32:15', message: 'Step 5/10 : COPY . .', type: 'info' },
    { timestamp: '10:32:20', message: 'Step 6/10 : RUN npm run build', type: 'info' },
    { timestamp: '10:32:45', message: 'Build completed successfully', type: 'success' },
    { timestamp: '10:33:00', message: 'Image ID: sha256:abc123def456', type: 'success' },
  ]);

  const terminalRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll && terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  useEffect(() => {
    const interval = setInterval(() => {
      const messages = [
        'Deploying application to cluster...',
        'Pod created successfully',
        'Health check passed',
        'Scaling to 3 replicas',
        'All endpoints healthy',
      ];
      const types: Array<'info' | 'success' | 'warning' | 'error'> = ['info', 'success', 'info', 'success', 'success'];
      const randomIndex = Math.floor(Math.random() * messages.length);

      setLogs(prev => [
        ...prev,
        {
          timestamp: new Date().toLocaleTimeString(),
          message: messages[randomIndex],
          type: types[randomIndex],
        },
      ]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getLogColor = (type: string) => {
    const colors = {
      info: 'text-blue-400',
      success: 'text-green-400',
      warning: 'text-yellow-400',
      error: 'text-red-400',
    };
    return colors[type as keyof typeof colors] || colors.info;
  };

  const copyToClipboard = () => {
    const logText = logs.map(log => `[${log.timestamp}] ${log.message}`).join('\n');
    navigator.clipboard.writeText(logText);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Build Terminal</h1>
        <p className="text-gray-400">Live build logs and deployment output</p>
      </div>

      <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden flex flex-col h-96">
        <div className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TerminalIcon className="w-5 h-5 text-green-400" />
            <span className="text-white font-semibold">Build Output</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={copyToClipboard}
              className="p-2 hover:bg-gray-700 rounded transition duration-150"
              title="Copy logs"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={clearLogs}
              className="p-2 hover:bg-gray-700 rounded transition duration-150"
              title="Clear logs"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        <div
          ref={terminalRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-1 bg-gray-950"
          style={{ scrollbarGutter: 'stable' }}
        >
          {logs.length === 0 ? (
            <div className="text-gray-500 text-center py-8">No logs</div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="flex">
                <span className="text-gray-600 mr-3 flex-shrink-0 w-20">[{log.timestamp}]</span>
                <span className={getLogColor(log.type)}>{log.message}</span>
              </div>
            ))
          )}
        </div>

        <div className="bg-gray-800 border-t border-gray-700 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Live • {logs.length} entries</span>
          </div>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`px-3 py-1 rounded text-sm font-medium transition duration-150 ${
              autoScroll
                ? 'bg-green-900/30 text-green-400 border border-green-700'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {autoScroll ? 'Auto Scroll: On' : 'Auto Scroll: Off'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Build Status</h3>
          <p className="text-2xl font-bold text-green-400">SUCCESS</p>
          <p className="text-gray-500 text-xs mt-2">Completed in 3m 15s</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Image Size</h3>
          <p className="text-2xl font-bold text-blue-400">245 MB</p>
          <p className="text-gray-500 text-xs mt-2">Compressed size</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Last Deploy</h3>
          <p className="text-2xl font-bold text-cyan-400">2024-02-06</p>
          <p className="text-gray-500 text-xs mt-2">10:33 UTC</p>
        </div>
      </div>
    </div>
  );
}
