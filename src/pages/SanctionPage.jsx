import React, { useState } from "react";
import "./SanctionPage.css";

export default function SanctionPage() {
  const [sanctions, setSanctions] = useState([
    { sanction: "Verbal Warning", type: "Minor", offense: "1st", severity: "Low" },
    { sanction: "Written Warning", type: "Minor", offense: "2nd", severity: "Moderate" },
    { sanction: "Counseling Required", type: "Minor", offense: "2nd", severity: "Moderate" },
    { sanction: "Community Service", type: "Minor", offense: "2nd", severity: "Moderate" },
    { sanction: "Suspension", type: "Major", offense: "3rd", severity: "High" },
    { sanction: "Expulsion", type: "Major", offense: "3rd", severity: "High" },
  ]);

  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filterOption, setFilterOption] = useState("");

  // Add New Row
  const handleAdd = () => {
    const newSanction = { sanction: "New Sanction", type: "Minor", offense: "1st", severity: "Low" };
    setSanctions([...sanctions, newSanction]);
  };

  // Delete Row
  const handleDelete = (index) => {
    const updated = sanctions.filter((_, i) => i !== index);
    setSanctions(updated);
  };

  // Edit Row
  const handleEdit = (index) => {
    const updated = [...sanctions];
    updated[index].sanction = prompt("Edit Sanction:", updated[index].sanction) || updated[index].sanction;
    setSanctions(updated);
  };

  // Export CSV
  const handleExport = () => {
    const header = ["Sanction,Type,Offense Level,Severity Level"];
    const rows = sanctions.map(s => `${s.sanction},${s.type},${s.offense},${s.severity}`);
    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "sanctions.csv";
    link.click();
  };

  // Bulk Upload
  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    alert(`Uploaded file: ${file.name}`);
  };

  // Download Template
  const handleDownloadTemplate = () => {
    const header = "Sanction,Type,Offense Level,Severity Level\n";
    const blob = new Blob([header], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "template.csv";
    link.click();
  };

  // Sorting logic
  const handleSort = (option) => {
    setFilterOption(option);
    setShowFilter(false);
  };

  // Apply filters/sorting
  const getFilteredSanctions = () => {
    let filtered = sanctions.filter((s) =>
      s.sanction.toLowerCase().includes(search.toLowerCase())
    );

    switch (filterOption) {
      case "az":
        filtered = [...filtered].sort((a, b) => a.sanction.localeCompare(b.sanction));
        break;
      case "za":
        filtered = [...filtered].sort((a, b) => b.sanction.localeCompare(a.sanction));
        break;
      case "type":
        filtered = [...filtered].sort((a, b) => a.type.localeCompare(b.type));
        break;
      case "severity":
        const severityOrder = { Low: 1, Moderate: 2, High: 3 };
        filtered = [...filtered].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
        break;
      case "offense":
        const offenseOrder = { "1st": 1, "2nd": 2, "3rd": 3 };
        filtered = [...filtered].sort((a, b) => offenseOrder[a.offense] - offenseOrder[b.offense]);
        break;
      default:
        break;
    }

    return filtered;
  };

  return (
    <div className="sanction-container">
      {/* Top Bar */}
      <div className="top-bar">
        <h2>Sanction Management</h2>
        <div className="user-account">
          <img src="/logo192.png" alt="logo" className="user-logo" />
          <select className="account-dropdown">
            <option>OSA</option>
            <option>Admin</option>
            <option>Dean</option>
          </select>
        </div>
      </div>

      {/* Header Toolbar with Search + Actions */}
      <div className="header-toolbar">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <div className="header-actions">
          <button onClick={handleAdd} className="btn add">+ Add</button>
          <label className="btn">
            Bulk Upload
            <input type="file" hidden onChange={handleBulkUpload} />
          </label>
          <button onClick={handleExport} className="btn">Export</button>

          {/* Filter Dropdown */}
          <div className="filter-dropdown">
            <button
              className="btn filter"
              onClick={() => setShowFilter(!showFilter)}
            >
              Filter ▼
            </button>
            {showFilter && (
              <div className="dropdown-content">
                <button onClick={() => handleSort("az")}>A-Z</button>
                <button onClick={() => handleSort("za")}>Z-A</button>
                <button onClick={() => handleSort("type")}>Category</button>
                <button onClick={() => handleSort("severity")}>Severity Level</button>
                <button onClick={() => handleSort("offense")}>Offense Level</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Sanction</th>
            <th>Type</th>
            <th>Offense Level</th>
            <th>Severity Level</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {getFilteredSanctions().map((s, i) => (
            <tr key={i}>
              <td>{s.sanction}</td>
              <td>{s.type}</td>
              <td>{s.offense}</td>
              <td>{s.severity}</td>
              <td>
                <button onClick={() => handleEdit(i)} className="icon-btn">✏️</button>
                <button onClick={() => handleDelete(i)} className="icon-btn">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="footer">
        <button onClick={handleDownloadTemplate} className="download-btn">⬇ Download Template</button>
      </div>
    </div>
  );
}
