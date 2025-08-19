import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./IncidentPage.css";

function IncidentPage() {
  // Sample Students
  const [students] = useState([
    { id: "01", name: "John Doe", dept: "BSIT", year: "III", section: "" },
    { id: "02", name: "Jane Smith", dept: "BSED", year: "II", section: "A" },
  ]);

  const location = useLocation();

  // State
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [violations, setViolations] = useState([]);
  const [formData, setFormData] = useState({
    type: "",
    sanction: "",
    violation: "",
    offense: "1st",
  });

  // If navigated with a student in location.state, set it as selected
  useEffect(() => {
    if (location?.state?.student) {
      setSelectedStudent(location.state.student);
    }
  }, [location]);

  // Bulk Upload
  const handleBulkUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      alert(`File "${file.name}" uploaded! (Processing logic here)`);
    }
  };

  // Export Table Data
  const handleExport = () => {
    const headers = ["ID", "Name", "Dept.", "Year", "Section", "Violation"];
    const rows = violations.map((v) => [
      v.id,
      v.name,
      v.dept,
      v.year,
      v.section,
      v.violation,
    ]);
    const tableData = [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([tableData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "incident_records.csv";
    a.click();
  };

  // Download Template
  const handleDownloadTemplate = () => {
    const csv = "ID,Name,Dept.,Year,Section,Violation\n";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "incident_template.csv";
    a.click();
  };

  // Configure student
  const handleConfigure = (student) => {
    setSelectedStudent(student);
  };

  // Form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add violation
  const handleAddViolation = () => {
    if (!selectedStudent) {
      alert("Select a student first!");
      return;
    }

    const newViolation = {
      ...selectedStudent,
      ...formData,
    };

    setViolations((prev) => [...prev, newViolation]);

    // reset dropdowns only
    setFormData({ type: "", sanction: "", violation: "", offense: "1st" });
  };

  // Delete violation
  const handleDelete = (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this violation?");
    if (confirmDelete) {
      setViolations((prev) => prev.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="incident-container">
      {/* Header */}
      <div className="incident-header-bar">
        <h1 className="incident-title">
          Student Management ▸ Incident Management
        </h1>
        <div className="user-account">
          <img src="/rcclogo.png" alt="RCC Logo" className="account-logo" />
          <span className="account-name">OSA</span>
          <span className="dropdown-icon">▾</span>
        </div>
      </div>

      {/* Violation Entry Form */}
      <div className="violation-entry">
        <h3>Violation Entry</h3>
        <div className="form-grid">
          <div>
            <label>Name of Student</label>
            <input type="text" value={selectedStudent?.name || ""} readOnly />
          </div>
          <div>
            <label>Year</label>
            <input type="text" value={selectedStudent?.year || ""} readOnly />
          </div>
          <div>
            <label>Student ID</label>
            <input type="text" value={selectedStudent?.id || ""} readOnly />
          </div>
          <div>
            <label>Types of Violation</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="">Select Violation</option>
              <option value="Minor">Minor</option>
              <option value="Major">Major</option>
            </select>
          </div>
          <div>
            <label>Number of Offense</label>
            <select
              name="offense"
              value={formData.offense}
              onChange={handleChange}
            >
              <option value="1st">1st</option>
              <option value="2nd">2nd</option>
              <option value="3rd">3rd</option>
            </select>
          </div>
          <div>
            <label>Violation</label>
            <select
              name="violation"
              value={formData.violation}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="No Uniform">No Uniform</option>
              <option value="Cheating">Cheating</option>
              <option value="Disrespect">Disrespect</option>
            </select>
          </div>
          <div>
            <label>Department</label>
            <input type="text" value={selectedStudent?.dept || ""} readOnly />
          </div>
          <div>
            <label>Sanction</label>
            <select
              name="sanction"
              value={formData.sanction}
              onChange={handleChange}
            >
              <option value="">Select Sanction</option>
              <option value="Written Warning">Written Warning</option>
              <option value="Suspension">Suspension</option>
              <option value="Community Service">Community Service</option>
            </select>
            <button className="add-btn" onClick={handleAddViolation}>
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Table Header Controls */}
      <div className="table-controls">
        <input type="text" placeholder="Search..." />
        <button
          className="bulk-upload"
          onClick={() => document.getElementById("bulkUploadInput").click()}
        >
          Bulk Upload
        </button>
        <input
          type="file"
          id="bulkUploadInput"
          style={{ display: "none" }}
          onChange={handleBulkUpload}
        />
        <button className="export-btn" onClick={handleExport}>
          Export
        </button>
      </div>

      {/* Data Table */}
      <table className="incident-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Dept.</th>
            <th>Year</th>
            <th>Section</th>
            <th>Violation</th>
            <th>Sanction</th>
            <th>Profile</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {violations.map((v, index) => (
            <tr key={index}>
              <td>{v.id}</td>
              <td>{v.name}</td>
              <td>{v.dept}</td>
              <td>{v.year}</td>
              <td>{v.section}</td>
              <td>{v.violation}</td>
              <td>{v.sanction}</td>
              <td>
                <button className="view-btn">View</button>
              </td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleConfigure(v)}
                >
                  ✎
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Download Template at Bottom Right */}
      <div className="download-template">
        <button onClick={handleDownloadTemplate}>Download Template</button>
      </div>
    </div>
  );
}

export default IncidentPage;
