import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import "../pages/SecretaryHome.css"; // reuse styling

export default function Resolutions() {
  const navigate = useNavigate();

  // Categories
  const categoryList = [
    "Barangay Resolutions",
    "BAC Resolutions",
    "Memorandums of Agreement (MOA)",
    "Barangay Ordinances"
  ];

  // State
  const [documents, setDocuments] = useState({
    "Barangay Resolutions": [],
    "BAC Resolutions": [],
    "Memorandums of Agreement (MOA)": [],
    "Barangay Ordinances": []
  });
  const [docForm, setDocForm] = useState({
    type: "",
    dateFormulation: "",
    resolutionNumber: "",
    subject: "",
    dateReleased: "",
    status: "Draft",
    description: ""
  });
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeTab, setActiveTab] = useState("Input");

  // Handlers
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setActiveTab("Input");
    setDocForm((prev) => ({ ...prev, type: category }));
  };

  const closeModal = () => {
    setSelectedCategory(null);
  };

  const saveDocument = () => {
    if (!docForm.type) return;
    setDocuments((prev) => ({
      ...prev,
      [docForm.type]: [...prev[docForm.type], { ...docForm }]
    }));
    setSelectedCategory(null);
    setDocForm({
      type: "",
      dateFormulation: "",
      resolutionNumber: "",
      subject: "",
      dateReleased: "",
      status: "Draft",
      description: ""
    });
  };

  return (
    <div className="app-root">
      <Sidebar />
      <div className="main-panel">
        <div className="main-card">
          <h1>Resolutions &amp; Legal Documents</h1>

          {/* Category Cards */}
          {!selectedCategory && (
            <div className="category-grid">
              {categoryList.map((cat) => (
                <div
                  key={cat}
                  className="category-card"
                  onClick={() => handleCategoryClick(cat)}
                >
                  <p className="category-label">Documents</p>
                  <h2 className="category-title">{cat}</h2>
                  <p className="category-link">Encode/Manage {cat} →</p>
                </div>
              ))}
            </div>
          )}

          {/* Modal Section */}
          {selectedCategory && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>{selectedCategory}</h2>
                </div>

                {/* Tabs */}
                <div className="tabs">
                  <button
                    className={activeTab === "Input" ? "active" : ""}
                    onClick={() => setActiveTab("Input")}
                  >
                    Input
                  </button>
                  <button
                    className={activeTab === "Records" ? "active" : ""}
                    onClick={() => setActiveTab("Records")}
                  >
                    Records
                  </button>
                </div>

                {/* Input Form */}
                {activeTab === "Input" && (
                  <div className="document-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Date of Formulation</label>
                        <input
                          type="date"
                          value={docForm.dateFormulation}
                          onChange={(e) =>
                            setDocForm({
                              ...docForm,
                              dateFormulation: e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Status / Remarks</label>
                        <select
                          value={docForm.status}
                          onChange={(e) =>
                            setDocForm({ ...docForm, status: e.target.value })
                          }
                        >
                          <option>Draft</option>
                          <option>For Signature</option>
                          <option>Completed</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Resolution Number</label>
                        <input
                          type="text"
                          placeholder="Number #"
                          value={docForm.resolutionNumber}
                          onChange={(e) =>
                            setDocForm({
                              ...docForm,
                              resolutionNumber: e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Category</label>
                        <select
                          value={docForm.type}
                          onChange={(e) =>
                            setDocForm({ ...docForm, type: e.target.value })
                          }
                        >
                          {categoryList.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Date Released</label>
                        <input
                          type="date"
                          value={docForm.dateReleased}
                          onChange={(e) =>
                            setDocForm({
                              ...docForm,
                              dateReleased: e.target.value
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Subject</label>
                      <input
                        type="text"
                        placeholder="Document Subject"
                        value={docForm.subject}
                        onChange={(e) =>
                          setDocForm({ ...docForm, subject: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        placeholder="Description Details..."
                        value={docForm.description}
                        onChange={(e) =>
                          setDocForm({
                            ...docForm,
                            description: e.target.value
                          })
                        }
                      />
                    </div>

                    <div className="form-actions">
                      <button onClick={saveDocument} className="add">
                        Register
                      </button>
                      <button onClick={closeModal} className="cancel">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Records Table */}
                {activeTab === "Records" && (
                  <div className="records-table">
                    {documents[selectedCategory].length === 0 ? (
                      <p>No records found for {selectedCategory}.</p>
                    ) : (
                      <table>
                        <thead>
                          <tr>
                            <th>Date Formulation</th>
                            <th>Resolution #</th>
                            <th>Subject</th>
                            <th>Date Released</th>
                            <th>Status</th>
                            <th>Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {documents[selectedCategory].map((doc, i) => (
                            <tr key={i}>
                              <td>{doc.dateFormulation}</td>
                              <td>{doc.resolutionNumber}</td>
                              <td>{doc.subject}</td>
                              <td>{doc.dateReleased}</td>
                              <td>{doc.status}</td>
                              <td>{doc.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
