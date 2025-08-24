import React, { useContext, useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../App";
import "./SecretaryHome.css"; // reuse your styling

const LS_INCOMING = "comm_incoming";
const LS_OUTGOING = "comm_outgoing";

export default function CommunicationsMonitoring() {
  const { user, logout } = useContext(AuthContext);
  const [menu, setMenu] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null); // 'incoming' | 'outgoing' | null
  const [activeTab, setActiveTab] = useState("Input"); // "Input" | "Records"
  const [search, setSearch] = useState("");

  // Records
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  // Edit state
  const [editIndex, setEditIndex] = useState(null); // number | null

  // Forms
  const emptyIncoming = {
    senderName: "",
    contactNumber: "",
    subject: "",
    dateReceived: "",
    timeReceived: "",
  };
  const emptyOutgoing = {
    recipientName: "",
    contactNumber: "",
    receivingAgency: "",
    subject: "",
    dateReleased: "",
    dateReceivedByRecipient: "",
    timeReceived: "",
  };

  const [inForm, setInForm] = useState(emptyIncoming);
  const [outForm, setOutForm] = useState(emptyOutgoing);

  // Load/save localStorage
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem(LS_INCOMING) || "[]");
      const b = JSON.parse(localStorage.getItem(LS_OUTGOING) || "[]");
      if (Array.isArray(a)) setIncoming(a);
      if (Array.isArray(b)) setOutgoing(b);
    } catch (e) {}
  }, []);
  useEffect(() => {
    localStorage.setItem(LS_INCOMING, JSON.stringify(incoming));
  }, [incoming]);
  useEffect(() => {
    localStorage.setItem(LS_OUTGOING, JSON.stringify(outgoing));
  }, [outgoing]);

  // Open modal from card
  const openCategory = (cat) => {
    setSelectedCategory(cat); // 'incoming' | 'outgoing'
    setActiveTab("Records"); // like your screenshot, show Records first
    setEditIndex(null);
    setInForm(emptyIncoming);
    setOutForm(emptyOutgoing);
    setSearch("");
  };

  // Save (add or edit)
  const saveIncoming = () => {
    if (!inForm.senderName || !inForm.dateReceived) return;
    if (editIndex !== null) {
      const copy = [...incoming];
      copy[editIndex] = inForm;
      setIncoming(copy);
    } else {
      setIncoming((p) => [inForm, ...p]);
    }
    setInForm(emptyIncoming);
    setEditIndex(null);
    setActiveTab("Records");
  };
  const saveOutgoing = () => {
    if (!outForm.recipientName || !outForm.dateReleased) return;
    if (editIndex !== null) {
      const copy = [...outgoing];
      copy[editIndex] = outForm;
      setOutgoing(copy);
    } else {
      setOutgoing((p) => [outForm, ...p]);
    }
    setOutForm(emptyOutgoing);
    setEditIndex(null);
    setActiveTab("Records");
  };

  // Edit / Delete
  const onEdit = (idx) => {
    setEditIndex(idx);
    setActiveTab("Input");
    if (selectedCategory === "incoming") setInForm(incoming[idx]);
    else setOutForm(outgoing[idx]);
  };
  const onDelete = (idx) => {
    if (!confirm("Delete this record?")) return;
    if (selectedCategory === "incoming") {
      setIncoming((p) => p.filter((_, i) => i !== idx));
    } else {
      setOutgoing((p) => p.filter((_, i) => i !== idx));
    }
  };

  // Search filter
  const filteredIncoming = useMemo(() => {
    if (!search) return incoming;
    const q = search.toLowerCase();
    return incoming.filter((r) =>
      [
        r.senderName,
        r.contactNumber,
        r.subject,
        r.dateReceived,
        r.timeReceived,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [incoming, search]);

  const filteredOutgoing = useMemo(() => {
    if (!search) return outgoing;
    const q = search.toLowerCase();
    return outgoing.filter((r) =>
      [
        r.recipientName,
        r.contactNumber,
        r.receivingAgency,
        r.subject,
        r.dateReleased,
        r.dateReceivedByRecipient,
        r.timeReceived,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [outgoing, search]);

  const closeModal = () => {
    setSelectedCategory(null);
    setActiveTab("Records");
    setEditIndex(null);
  };

  const doPrint = () => {
    // Print just the modal content (see CSS below)
    window.print();
  };

  const isIncoming = selectedCategory === "incoming";
  const headerTitle = isIncoming ? "Incoming Letters" : "Outgoing Letters";

  return (
    <div className="app-root">
      <Sidebar user={user} menu={menu} setMenu={setMenu} logout={logout} />

      <div className="main-panel">
        <div className="main-card">
          <h1>Communications Monitoring</h1>

          {/* Cards first */}
          {!selectedCategory && (
            <div className="category-grid">
              <div className="category-card" onClick={() => openCategory("incoming")}>
                <p className="category-label">Letters</p>
                <h2 className="category-title">Incoming</h2>
                <p className="category-link">Encode/Manage Incoming Letters →</p>
              </div>
              <div className="category-card" onClick={() => openCategory("outgoing")}>
                <p className="category-label">Letters</p>
                <h2 className="category-title">Outgoing</h2>
                <p className="category-link">Encode/Manage Outgoing Letters →</p>
              </div>
            </div>
          )}

          {/* Modal */}
          {selectedCategory && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal modal-print-area" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>
                    {headerTitle}
                  </h2>

                  <div className="toolbar">
                    <div className="search-wrap">
                      <input
                        className="search-input"
                        placeholder="Search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>

                    <button
                      className="btn-ghost small"
                      onClick={() => setActiveTab("Input")}
                      title="Add new"
                    >
                      ＋
                    </button>
                    <button className="btn-ghost small" onClick={doPrint} title="Print">
                      🖨️
                    </button>
                    <button className="btn-ghost small" onClick={closeModal} title="Close">
                      ✖
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="tabs">
                  <button
                    className={activeTab === "Input" ? "active" : ""}
                    onClick={() => setActiveTab("Input")}
                  >
                    {isIncoming ? "Incoming" : "Outgoing"}
                  </button>
                  <button
                    className={activeTab === "Records" ? "active" : ""}
                    onClick={() => setActiveTab("Records")}
                  >
                    Records
                  </button>
                </div>

                {/* INPUT — Incoming */}
                {activeTab === "Input" && isIncoming && (
                  <div className="document-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Sender’s Name</label>
                        <input
                          type="text"
                          value={inForm.senderName}
                          onChange={(e) => setInForm({ ...inForm, senderName: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Contact Number</label>
                        <input
                          type="text"
                          value={inForm.contactNumber}
                          onChange={(e) => setInForm({ ...inForm, contactNumber: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Subject / Description</label>
                      <input
                        type="text"
                        value={inForm.subject}
                        onChange={(e) => setInForm({ ...inForm, subject: e.target.value })}
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Date Received</label>
                        <input
                          type="date"
                          value={inForm.dateReceived}
                          onChange={(e) => setInForm({ ...inForm, dateReceived: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Time Received</label>
                        <input
                          type="time"
                          value={inForm.timeReceived}
                          onChange={(e) => setInForm({ ...inForm, timeReceived: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button className="add" onClick={saveIncoming}>
                        {editIndex !== null ? "Update" : "Save"}
                      </button>
                      <button className="cancel" onClick={() => setActiveTab("Records")}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* INPUT — Outgoing */}
                {activeTab === "Input" && !isIncoming && (
                  <div className="document-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Recipient’s Name</label>
                        <input
                          type="text"
                          value={outForm.recipientName}
                          onChange={(e) =>
                            setOutForm({ ...outForm, recipientName: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Contact Number</label>
                        <input
                          type="text"
                          value={outForm.contactNumber}
                          onChange={(e) =>
                            setOutForm({ ...outForm, contactNumber: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Receiving Agency</label>
                        <input
                          type="text"
                          value={outForm.receivingAgency}
                          onChange={(e) =>
                            setOutForm({ ...outForm, receivingAgency: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Subject / Description</label>
                        <input
                          type="text"
                          value={outForm.subject}
                          onChange={(e) => setOutForm({ ...outForm, subject: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Date Released</label>
                        <input
                          type="date"
                          value={outForm.dateReleased}
                          onChange={(e) =>
                            setOutForm({ ...outForm, dateReleased: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Date Received by Recipient</label>
                        <input
                          type="date"
                          value={outForm.dateReceivedByRecipient}
                          onChange={(e) =>
                            setOutForm({
                              ...outForm,
                              dateReceivedByRecipient: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Time Received</label>
                        <input
                          type="time"
                          value={outForm.timeReceived}
                          onChange={(e) =>
                            setOutForm({ ...outForm, timeReceived: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button className="add" onClick={saveOutgoing}>
                        {editIndex !== null ? "Update" : "Save"}
                      </button>
                      <button className="cancel" onClick={() => setActiveTab("Records")}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* RECORDS TABLE */}
                {activeTab === "Records" && (
                  <div className="records-table">
                    {isIncoming ? (
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: 26 }}></th>
                            <th>Sender’s Name</th>
                            <th>Contact Number</th>
                            <th>Subject / Description</th>
                            <th>Date Received</th>
                            <th>Time Received</th>
                            <th style={{ width: 110 }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredIncoming.length === 0 && (
                            <tr>
                              <td colSpan={7} style={{ textAlign: "center", padding: 16 }}>
                                No records.
                              </td>
                            </tr>
                          )}
                          {filteredIncoming.map((r, i) => (
                            <tr key={i}>
                              <td>
                                <input type="checkbox" />
                              </td>
                              <td>{r.senderName}</td>
                              <td>{r.contactNumber}</td>
                              <td>{r.subject}</td>
                              <td>{r.dateReceived}</td>
                              <td>{r.timeReceived}</td>
                              <td className="row-actions">
                                <button className="xs" onClick={() => onEdit(i)} title="Edit">
                                  ✎
                                </button>
                                <button className="xs danger" onClick={() => onDelete(i)} title="Delete">
                                  🗑
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: 26 }}></th>
                            <th>Recipient’s Name</th>
                            <th>Contact Number</th>
                            <th>Receiving Agency</th>
                            <th>Subject / Description</th>
                            <th>Date Released</th>
                            <th>Date Received by Recipient</th>
                            <th>Time Received</th>
                            <th style={{ width: 110 }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredOutgoing.length === 0 && (
                            <tr>
                              <td colSpan={9} style={{ textAlign: "center", padding: 16 }}>
                                No records.
                              </td>
                            </tr>
                          )}
                          {filteredOutgoing.map((r, i) => (
                            <tr key={i}>
                              <td>
                                <input type="checkbox" />
                              </td>
                              <td>{r.recipientName}</td>
                              <td>{r.contactNumber}</td>
                              <td>{r.receivingAgency}</td>
                              <td>{r.subject}</td>
                              <td>{r.dateReleased}</td>
                              <td>{r.dateReceivedByRecipient}</td>
                              <td>{r.timeReceived}</td>
                              <td className="row-actions">
                                <button className="xs" onClick={() => onEdit(i)} title="Edit">
                                  ✎
                                </button>
                                <button className="xs danger" onClick={() => onDelete(i)} title="Delete">
                                  🗑
                                </button>
                              </td>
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
