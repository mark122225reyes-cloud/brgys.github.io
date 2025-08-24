import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import "./FinancialMonitoring.css";

export default function FinancialMonitoring({ user, logout }) {
  const navigate = useNavigate();
  const [menu, setMenu] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({});
  const [editIndex, setEditIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const categoryColumns = {
    "Approved Annual Budget Tracking": [
      "Disbursement Date",
      "DV No.",
      "Subject / Purpose",
      "Check Date",
      "Check Number",
      "Program Balance",
      "Overall Budget Balance",
    ],
    "Purchase Order (PO) Monitoring": [
      "PO Number",
      "Purchase Date",
      "Delivery Date",
      "Supplier Name",
      "Contact Number",
      "Items",
    ],
    "Purchase Request Monitoring": [
      "Release Date",
      "Release Time",
      "PO Number",
      "Subject / Purpose",
      "Delivery Date",
      "Supplier Name",
      "Remaining Balance",
    ],
  };

  const getStorageKey = (category) =>
    `finance_${category.replace(/\s+/g, "_")}`;

  useEffect(() => {
    if (activeCategory) {
      const saved = localStorage.getItem(getStorageKey(activeCategory));
      setData(saved ? JSON.parse(saved) : []);
    }
  }, [activeCategory]);

  const saveData = (newData) => {
    setData(newData);
    localStorage.setItem(getStorageKey(activeCategory), JSON.stringify(newData));
  };

  const applyAutoLogic = (form) => {
    if (activeCategory === "Purchase Order (PO) Monitoring") {
      if (!form["PO Number"]) {
        form["PO Number"] =
          "PO" +
          new Date().getFullYear() +
          (data.length + 1).toString().padStart(4, "0");
      }
    }
    return form;
  };

  const handleAddOrUpdate = () => {
    let updatedForm = applyAutoLogic({ ...formData });
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = updatedForm;
      saveData(updated);
      setEditIndex(null);
    } else {
      saveData([...data, updatedForm]);
    }
    setFormData({});
    setShowForm(false);
  };

  const handleDelete = (index) => {
    const updated = data.filter((_, i) => i !== index);
    saveData(updated);
  };

  // Format currency to Philippine Peso ₱
  const formatPeso = (value) =>
    `₱${Number(value || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const filteredData = data.filter((row) =>
    Object.values(row).some((val) =>
      JSON.stringify(val)?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="app-root">
      <Sidebar user={user} menu={menu} setMenu={setMenu} logout={logout} />

      <div className="main-panel">
        {!activeCategory ? (
          <div className="main-card">
            <h1>Financial Monitoring</h1>
            <div className="category-grid">
              {Object.keys(categoryColumns).map((cat) => (
                <div
                  key={cat}
                  className="category-card"
                  onClick={() => setActiveCategory(cat)}
                >
                  <p className="category-label">Finance</p>
                  <h2 className="category-title">{cat}</h2>
                  <p className="category-link">Open →</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="modal-fullscreen">
            <div className="modal-header">
              <h2>{activeCategory}</h2>
              <button onClick={() => setActiveCategory(null)}>✕ Close</button>
            </div>

            {/* Toolbar */}
            <div className="toolbar">
              <input
                className="search-box"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                onClick={() => {
                  setFormData({ Items: [] });
                  setShowForm(true);
                }}
              >
                ➕ Add Record
              </button>
              <button onClick={() => window.print()}>🖨 Print</button>
            </div>

            {/* Purchase Order Special Layout */}
            {activeCategory === "Purchase Order (PO) Monitoring" ? (
              <div className="purchase-order-container">
                {filteredData.map((row, i) => {
                  const subtotal = row.Items?.reduce(
                    (sum, item) =>
                      sum +
                      (Number(item.Quantity) || 0) *
                        (Number(item.UnitPrice) || 0),
                    0
                  );
                  const tax = subtotal * 0.07;
                  return (
                    <div key={i} className="purchase-order-card">
                      <h1>Purchase Order</h1>
                      <div className="po-details">
                        <div>
                          <h3>Your Barangay Details</h3>
                          <p>Barangay Hall, Your Municipality</p>
                          <p>Philippines</p>
                        </div>
                        <div>
                          <p>
                            <strong>PO Number:</strong> {row["PO Number"]}
                          </p>
                          <p>
                            <strong>Purchase Date:</strong>{" "}
                            {row["Purchase Date"]}
                          </p>
                          <p>
                            <strong>Delivery Date:</strong>{" "}
                            {row["Delivery Date"]}
                          </p>
                        </div>
                      </div>

                      <div className="po-supplier">
                        <h3>Supplier</h3>
                        <p>{row["Supplier Name"]}</p>
                        <p>Contact: {row["Contact Number"]}</p>
                      </div>

                      {/* Items Table */}
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Description</th>
                            <th>Qty</th>
                            <th>Unit Price</th>
                            <th>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {row.Items?.map((item, idx) => {
                            const total =
                              (Number(item.Quantity) || 0) *
                              (Number(item.UnitPrice) || 0);
                            return (
                              <tr key={idx}>
                                <td>{idx + 1}</td>
                                <td>{item.Description}</td>
                                <td>{item.Quantity}</td>
                                <td>{formatPeso(item.UnitPrice)}</td>
                                <td>{formatPeso(total)}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      <div className="po-summary">
                        <p>Sub Total: {formatPeso(subtotal)}</p>
                        <p>Tax (7%): {formatPeso(tax)}</p>
                        <h2>Total: {formatPeso(subtotal + tax)}</h2>
                      </div>

                      <div className="po-footer">
                        <p>Authorized By: Barangay Treasurer</p>
                        <p>Date: {row["Purchase Date"]}</p>
                      </div>

                      <div className="actions">
                        <button
                          onClick={() => {
                            setFormData(row);
                            setEditIndex(i);
                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>
                        <button onClick={() => handleDelete(i)}>Delete</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Default Table */
              <table className="data-table">
                <thead>
                  <tr>
                    {categoryColumns[activeCategory].map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((row, i) => (
                    <tr key={i}>
                      {categoryColumns[activeCategory].map((col) => (
                        <td key={col}>
                          {col === "Items"
                            ? `${row.Items?.length || 0} items`
                            : row[col] || ""}
                        </td>
                      ))}
                      <td>
                        <button
                          onClick={() => {
                            setFormData(row);
                            setEditIndex(i);
                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>
                        <button onClick={() => handleDelete(i)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Add/Edit Form */}
            {showForm && (
              <div className="form-modal">
                <div className="form-container">
                  <h3>{editIndex !== null ? "Edit Record" : "Add New Record"}</h3>

                  {activeCategory === "Purchase Order (PO) Monitoring" ? (
                    <>
                      <input
                        placeholder="PO Number"
                        value={formData["PO Number"] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ["PO Number"]: e.target.value,
                          })
                        }
                      />
                      <input
                        placeholder="Purchase Date"
                        value={formData["Purchase Date"] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ["Purchase Date"]: e.target.value,
                          })
                        }
                      />
                      <input
                        placeholder="Delivery Date"
                        value={formData["Delivery Date"] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ["Delivery Date"]: e.target.value,
                          })
                        }
                      />
                      <input
                        placeholder="Supplier Name"
                        value={formData["Supplier Name"] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ["Supplier Name"]: e.target.value,
                          })
                        }
                      />
                      <input
                        placeholder="Contact Number"
                        value={formData["Contact Number"] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ["Contact Number"]: e.target.value,
                          })
                        }
                      />

                      <h4>Items</h4>
                      {(formData.Items || []).map((item, idx) => (
                        <div key={idx} className="po-item-form">
                          <input
                            placeholder="Description"
                            value={item.Description || ""}
                            onChange={(e) => {
                              const updated = [...formData.Items];
                              updated[idx].Description = e.target.value;
                              setFormData({ ...formData, Items: updated });
                            }}
                          />
                          <input
                            placeholder="Qty"
                            type="number"
                            value={item.Quantity || ""}
                            onChange={(e) => {
                              const updated = [...formData.Items];
                              updated[idx].Quantity = e.target.value;
                              setFormData({ ...formData, Items: updated });
                            }}
                          />
                          <input
                            placeholder="Unit Price"
                            type="number"
                            value={item.UnitPrice || ""}
                            onChange={(e) => {
                              const updated = [...formData.Items];
                              updated[idx].UnitPrice = e.target.value;
                              setFormData({ ...formData, Items: updated });
                            }}
                          />
                          <button
                            onClick={() => {
                              const updated = [...formData.Items];
                              updated.splice(idx, 1);
                              setFormData({ ...formData, Items: updated });
                            }}
                          >
                            ❌
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          setFormData({
                            ...formData,
                            Items: [...(formData.Items || []), {}],
                          })
                        }
                      >
                        ➕ Add Item
                      </button>
                    </>
                  ) : (
                    categoryColumns[activeCategory].map(
                      (col) =>
                        col !== "Items" && (
                          <input
                            key={col}
                            placeholder={col}
                            value={formData[col] || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                [col]: e.target.value,
                              })
                            }
                          />
                        )
                    )
                  )}

                  <div className="form-actions">
                    <button onClick={handleAddOrUpdate}>
                      {editIndex !== null ? "Update" : "Add"}
                    </button>
                    <button
                      onClick={() => {
                        setShowForm(false);
                        setFormData({});
                        setEditIndex(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
