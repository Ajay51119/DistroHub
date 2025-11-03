import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import Terminal from '../components/Shared/Terminal';

const TerminalWindow = ({ id }) => {
  const nodeRef = useRef(null);

  return (
    <Draggable nodeRef={nodeRef} defaultPosition={{ x: 100, y: 100 }}>
      <div
        ref={nodeRef}
        className="bg-[#1e1e2e] border border-gray-600 rounded-lg shadow-lg w-[700px] h-[400px] flex flex-col"
        style={{ resize: 'both', overflow: 'hidden' }}
      >
        {/* Header */}
        <div className="bg-gray-800 px-3 py-2 flex items-center justify-between cursor-move">
          <span className="text-white font-bold">Terminal</span>
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-2 overflow-auto">
          <Terminal />
        </div>
      </div>
    </Draggable>
  );
};

export default TerminalWindow;
