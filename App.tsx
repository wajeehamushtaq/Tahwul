
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'perspectives':
        return <ProjectDetails />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-slate-800">Page under construction</h2>
              <p className="text-slate-500">Navigate to Dashboard or Tasks to see implemented screens.</p>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="bg-[#1a2d4c] text-white px-6 py-2 rounded-lg text-sm font-bold"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
