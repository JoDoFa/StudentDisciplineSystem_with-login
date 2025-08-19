// src/pages/ViolationPage.jsx
import React from "react";
import "./ViolationPage.css";
import { FaEdit, FaTrash } from "react-icons/fa";

const violations = [
  { violation: "Late", type: "Minor", severity: "Moderate" },
  { violation: "No Uniform", type: "Minor", severity: "High" },
  { violation: "No ID", type: "Major", severity: "High" },
  { violation: "Disruptive Behavior", type: "Major", severity: "High" },
  { violation: "Smoking", type: "Major", severity: "High" },
  { violation: "Vandalism", type: "Major", severity: "High" },
];

export default function ViolationPage() {
  return (
    <div className="violation-container">
      <div className="violation-header">
        <h2>Violation Management</h2>
        <div className="violation-controls">
          <input type="text" placeholder="Search..." className="search-input" />
          <button className="btn primary">+ Add</button>
          <button className="btn secondary">Bulk Upload</button>
          <button className="btn secondary">Export</button>
        </div>
      </div>

      <div className="violation-table-container">
        <table className="violation-table">
          <thead>
            <tr>
              <th>Violation</th>
              <th>Type</th>
              <th>Severity Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {violations.map((v, i) => (
              <tr key={i}>
                <td>{v.violation}</td>
                <td>{v.type}</td>
                <td>{v.severity}</td>
                <td>
                  <FaEdit className="icon edit-icon" />
                  <FaTrash className="icon delete-icon" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="download-template">
        <button className="btn download">Download Template</button>
      </div>
    </div>
  );
}
