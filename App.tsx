
import React from 'react';
import Header from './components/Header';
import TodoList from './components/TodoList';
import Timer from './components/Timer';
import AmbiancePlayer from './components/AmbiancePlayer';
import AiHelper from './components/AiHelper';
import Resources from './components/Resources';
import WaterReminder from './components/WaterReminder';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 selection:bg-cyan-500 selection:text-white">
      <Header />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Main Focus Area */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <Timer />
            <TodoList />
          </div>

          {/* Side Tools */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <AmbiancePlayer />
            <Resources />
          </div>

          {/* AI Helper - Full Width */}
          <div className="lg:col-span-5">
            <AiHelper />
          </div>

        </div>
      </main>
      <WaterReminder />
    </div>
  );
};

export default App;
