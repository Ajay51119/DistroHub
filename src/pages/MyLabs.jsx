// src/pages/MyLabs.jsx
import React, { useState } from "react";
import Sidebar from "../components/Shared/Sidebar";
import { FaTrashAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const initialLabs = [
  { id: 1, name: "Web Server Exploitation", username: "cyber_ninja", badge: "Admin" },
  { id: 2, name: "Buffer Overflow 101", username: "cyber_ninja", badge: "Admin" },
  { id: 3, name: "Privilege Escalation on Linux", username: "net-runner", badge: "SuperAdmin" },
  { id: 4, name: "SQL Injection Basics", username: "net-runner", badge: "SuperAdmin" },
  { id: 5, name: "Cross-Site Scripting (XSS)", username: "ghost_hacker", badge: "Admin" },
  { id: 6, name: "Denial of Service (DoS)", username: "ghost_hacker", badge: "User" },
  { id: 7, name: "Phishing Attacks", username: "pawn_star", badge: "User" },
  { id: 8, name: "Malware Analysis", username: "pawn_star", badge: "User" },
  { id: 9, name: "Reverse Engineering", username: "hacker_one", badge: "User" },
];

const MyLabs = () => {
  const [labs, setLabs] = useState(initialLabs);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(5);
  const [selectedLabs, setSelectedLabs] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const indexOfLastLab = currentPage * rowsPerPage;
  const indexOfFirstLab = indexOfLastLab - rowsPerPage;
  const currentLabs = labs.slice(indexOfFirstLab, indexOfLastLab);
  const totalRows = labs.length;
  const totalPages = Math.ceil(totalRows / rowsPerPage);

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  // Delete single lab
  const handleDelete = (labId) => {
    setLabs((prevLabs) => prevLabs.filter((lab) => lab.id !== labId));
    setSelectedLabs((prev) => prev.filter((id) => id !== labId));
  };

  // Delete multiple labs
  const handleDeleteSelected = () => {
    setLabs((prevLabs) => prevLabs.filter((lab) => !selectedLabs.includes(lab.id)));
    setSelectedLabs([]);
    setSelectAll(false);
  };

  // Handle badge dropdown change
  const handleBadgeChange = (labId, newBadge) => {
    setLabs((prevLabs) =>
      prevLabs.map((lab) => (lab.id === labId ? { ...lab, badge: newBadge } : lab))
    );
  };

  // Handle checkbox toggle
  const toggleCheckbox = (labId) => {
    if (selectedLabs.includes(labId)) {
      setSelectedLabs(selectedLabs.filter((id) => id !== labId));
    } else {
      setSelectedLabs([...selectedLabs, labId]);
    }
  };

  // Handle select all
  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedLabs([]);
    } else {
      setSelectedLabs(currentLabs.map((lab) => lab.id));
    }
    setSelectAll(!selectAll);
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "SuperAdmin":
        return "bg-green-500";
      case "Admin":
        return "bg-yellow-500";
      case "User":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  // Stats
  const superAdminCount = labs.filter((lab) => lab.badge === "SuperAdmin").length;
  const adminCount = labs.filter((lab) => lab.badge === "Admin").length;
  const userCount = labs.filter((lab) => lab.badge === "User").length;

  return (
    <div className="flex min-h-screen bg-white text-black">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">My Labs</h1>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border rounded-lg p-6 text-center shadow">
            <h2 className="text-lg font-semibold">Total Labs</h2>
            <p className="text-2xl font-bold text-green-600">{totalRows}</p>
          </div>
          <div className="bg-white border rounded-lg p-6 text-center shadow">
            <h2 className="text-lg font-semibold">Admin</h2>
            <p className="text-2xl font-bold text-yellow-600">{adminCount}</p>
          </div>
          <div className="bg-white border rounded-lg p-6 text-center shadow">
            <h2 className="text-lg font-semibold">User</h2>
            <p className="text-2xl font-bold text-red-600">{userCount}</p>
          </div>
          <div className="bg-white border rounded-lg p-6 text-center shadow">
            <h2 className="text-lg font-semibold">SuperAdmin</h2>
            <p className="text-2xl font-bold text-green-600">{superAdminCount}</p>
          </div>
        </div>

        {/* Delete Selected Button */}
        {selectedLabs.length > 0 && (
          <div className="mb-4 flex justify-end">
            <button
              onClick={handleDeleteSelected}
              className="px-4 py-2 bg-red-500 text-white rounded shadow hover:bg-red-600 transition"
            >
              Delete Selected ({selectedLabs.length})
            </button>
          </div>
        )}

        {/* Labs Table */}
        <div className="bg-white border rounded-lg shadow p-6">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Username</th>
                <th className="px-4 py-2 text-left">Lab Name</th>
                <th className="px-4 py-2 text-left">Badge</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentLabs.map((lab) => (
                <tr
                  key={lab.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedLabs.includes(lab.id)}
                      onChange={() => toggleCheckbox(lab.id)}
                    />
                  </td>
                  <td className="px-4 py-2">{lab.id}</td>
                  <td className="px-4 py-2">{lab.username}</td>
                  <td className="px-4 py-2">{lab.name}</td>
                  <td className="px-4 py-2">
                    <select
                      value={lab.badge}
                      onChange={(e) => handleBadgeChange(lab.id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-xs font-bold text-white cursor-pointer ${getBadgeColor(
                        lab.badge
                      )}`}
                    >
                      <option value="SuperAdmin">SuperAdmin</option>
                      <option value="Admin">Admin</option>
                      <option value="User">User</option>
                    </select>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDelete(lab.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-600">
              Rows per page: {indexOfFirstLab + 1}–
              {Math.min(indexOfLastLab, totalRows)} of {totalRows}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="p-2 border rounded disabled:opacity-40"
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="p-2 border rounded disabled:opacity-40"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyLabs;
