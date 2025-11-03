// src/pages/TerminalPage.jsx
import React, { useState } from "react";
import Sidebar from "../components/Shared/Sidebar";
import Terminal from "../components/Shared/Terminal";
import Draggable from "react-draggable";
import { Terminal as TerminalIcon } from "lucide-react";

const TerminalPage = () => {
  const [terminals, setTerminals] = useState([]);
  const [zIndexCounter, setZIndexCounter] = useState(10);

  // Add new terminal
  const addTerminal = () => {
    const id = Date.now();
    setTerminals((prev) => [
      ...prev,
      {
        id,
        nodeRef: React.createRef(),
        minimized: false,
        maximized: false,
        zIndex: zIndexCounter,
      },
    ]);
    setZIndexCounter((z) => z + 1);
  };

  // Close terminal
  const closeTerminal = (id) => {
    setTerminals((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle minimize
  const toggleMinimize = (id) => {
    setTerminals((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, minimized: !t.minimized } : t
      )
    );
  };

  // Toggle maximize
  const toggleMaximize = (id) => {
    setTerminals((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, maximized: !t.maximized } : t
      )
    );
  };

  // Focus (bring to front)
  const focusTerminal = (id) => {
    setZIndexCounter((z) => z + 1);
    setTerminals((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, minimized: false, zIndex: zIndexCounter } : t
      )
    );
  };

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light relative">
      {/* Sidebar */}
      <Sidebar />

      {/* Desktop */}
      <div className="flex-1 relative overflow-hidden">
        {/* Wallpaper */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/linuxwallpaper.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Top Menu Bar */}
        <div className="absolute top-0 left-0 right-0 h-10 bg-gray-900 text-white flex items-center justify-between px-4 z-20 shadow">
          {/* Left - App icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={addTerminal}
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-700"
            >
              <TerminalIcon size={18} /> Terminal
            </button>
          </div>

          {/* Center - Open terminals */}
          <div className="flex gap-3">
            {terminals.map((term) => (
              <div
                key={term.id}
                onClick={() => focusTerminal(term.id)}
                className={`px-3 py-1 rounded cursor-pointer ${
                  term.minimized ? "bg-gray-600" : "bg-gray-800"
                } hover:bg-gray-700`}
              >
                Terminal {term.id.toString().slice(-4)}
              </div>
            ))}
          </div>

          {/* Right - system info */}
          <div className="text-sm text-gray-400">🕒 12:45 | Linux</div>
        </div>

        {/* Draggable Terminals */}
        {terminals.map((term) =>
          term.minimized ? null : (
            <Draggable
              key={term.id}
              nodeRef={term.nodeRef}
              defaultPosition={{ x: 150, y: 100 }}
              bounds="parent"
              onStart={() => focusTerminal(term.id)}
            >
              <div
                ref={term.nodeRef}
                className="bg-[#1e1e2e] border border-gray-600 rounded-lg shadow-lg absolute flex flex-col"
                style={{
                  zIndex: term.zIndex,
                  width: term.maximized ? "100%" : "700px",
                  height: term.maximized ? "calc(100% - 40px)" : "400px",
                  top: term.maximized ? "40px" : undefined,
                  left: term.maximized ? "0" : undefined,
                  resize: term.maximized ? "none" : "both",
                  overflow: "hidden",
                }}
                onMouseDown={() => focusTerminal(term.id)}
              >
                {/* Window header */}
                <div className="bg-gray-800 px-3 py-2 flex items-center justify-between cursor-move">
                  <span className="text-white font-bold">Terminal</span>
                  <div className="flex gap-2 items-center">
                    {/* Red - Close */}
                    <span
                      onClick={() => closeTerminal(term.id)}
                      className="w-3 h-3 rounded-full bg-red-500 cursor-pointer"
                    ></span>
                    {/* Yellow - Minimize */}
                    <span
                      onClick={() => toggleMinimize(term.id)}
                      className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer"
                    ></span>
                    {/* Green - Maximize */}
                    <span
                      onClick={() => toggleMaximize(term.id)}
                      className="w-3 h-3 rounded-full bg-green-500 cursor-pointer"
                    ></span>
                  </div>
                </div>

                {/* Terminal content */}
                <div className="flex-1 p-2 overflow-auto">
                  <Terminal />
                </div>
              </div>
            </Draggable>
          )
        )}
      </div>
    </div>
  );
};

export default TerminalPage;
