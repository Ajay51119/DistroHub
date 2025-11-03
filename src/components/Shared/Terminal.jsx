import React, { useState, useRef, useEffect } from "react";

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: "systemInfo" },
    { type: "output", text: "Welcome to Hammy Terminal 🚀" },
    { type: "output", text: "Type 'help' to see available commands." },
  ]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentPath, setCurrentPath] = useState("~");

  const terminalRef = useRef(null);

  const fileSystem = {
    "~": ["Documents", "Downloads", "README.md", "secret_file.txt"],
    "~/Documents": ["notes.txt", "project_plan.doc"],
    "~/Downloads": ["exploit.zip"],
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (command) => {
    let output = "";
    const parts = command.trim().split(" ");
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case "help":
        output = "Commands: ls | pwd | cd [dir] | clear | help";
        break;
      case "ls":
        output = (fileSystem[currentPath] || []).join("   ");
        break;
      case "pwd":
        output = currentPath;
        break;
      case "cd":
        if (!arg) {
          output = "cd: missing operand";
        } else if (arg === "..") {
          if (currentPath !== "~") {
            const newPath = currentPath.substring(
              0,
              currentPath.lastIndexOf("/")
            );
            setCurrentPath(newPath || "~");
          }
        } else if (fileSystem[`${currentPath}/${arg}`]) {
          setCurrentPath(`${currentPath}/${arg}`);
        } else if (arg === "~") {
          setCurrentPath("~");
        } else {
          output = `cd: no such file or directory: ${arg}`;
        }
        break;
      case "clear":
        setHistory([{ type: "systemInfo" }]);
        return;
      case "":
        output = "";
        break;
      default:
        output = `Command not found: ${cmd}`;
        break;
    }

    setHistory((prev) => [
      ...prev,
      { type: "prompt", path: currentPath, text: command },
      { type: "output", text: output },
    ]);

    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCommand(currentCommand);
      setCurrentCommand("");
    } else if (e.key === "ArrowUp") {
      if (
        commandHistory.length > 0 &&
        historyIndex < commandHistory.length - 1
      ) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCurrentCommand(
          commandHistory[commandHistory.length - 1 - newIndex]
        );
      }
    } else if (e.key === "ArrowDown") {
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentCommand(
          commandHistory[commandHistory.length - 1 - newIndex]
        );
      } else {
        setHistoryIndex(-1);
        setCurrentCommand("");
      }
    }
  };

  // Simple syntax highlighting
  const highlightOutput = (text) => {
    if (!text) return null;
    if (text.startsWith("cd:") || text.startsWith("Command not found"))
      return <span className="text-red-400">{text}</span>;
    if (text.includes("Documents") || text.includes("Downloads"))
      return <span className="text-blue-400">{text}</span>;
    return <span className="text-green-300">{text}</span>;
  };

  const renderSystemInfo = () => (
    <div className="flex gap-6 mb-4">
      {/* 🔥 New Stylish Logo */}
      <div className="text-pink-400 whitespace-pre font-bold drop-shadow-[0_0_10px_#ec4899]">
        {`
      ╭───────╮
     (   ⚡   )
      ╰──┬───╯
         │
        / \\
        `}
      </div>

      {/* Concise system info */}
      <div className="text-gray-300 leading-relaxed text-sm">
        <span className="text-green-400">hammy@pc</span>
        <br />───────────────
        <br />OS: Pop!_OS 22.04
        <br />Host: XPS 15
        <br />Uptime: 6h 13m
        <br />Memory: 14GB / 31GB
      </div>
    </div>
  );

  return (
    <div
      className="bg-black/40 backdrop-blur-xl text-text-light font-mono p-4 rounded-lg h-full overflow-y-auto border border-gray-600 shadow-lg shadow-black/50"
      ref={terminalRef}
    >
      {history.map((line, index) => (
        <div key={index} className="mb-1">
          {line.type === "systemInfo" ? (
            renderSystemInfo()
          ) : line.type === "output" ? (
            <pre className="whitespace-pre-wrap">{highlightOutput(line.text)}</pre>
          ) : (
            <div className="flex items-center">
              <span className="text-blue-400 font-bold">{line.path}</span>
              <span className="mx-2 text-gray-400">$</span>
              <span className="text-pink-400">{line.text}</span>
            </div>
          )}
        </div>
      ))}
      {/* Current input */}
      <div className="flex items-center">
        <span className="text-blue-400 font-bold">{currentPath}</span>
        <span className="mx-2 text-gray-400">$</span>
        <input
          type="text"
          value={currentCommand}
          onChange={(e) => setCurrentCommand(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-green-300 outline-none border-none caret-pink-500"
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
