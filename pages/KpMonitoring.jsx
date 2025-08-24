// src/pages/KPCaseMonitoring.jsx
import React, { useState, useEffect } from "react";
import hojBg from "../assets/hoj.jpg";


export default function KPCaseMonitoring() {
  const [cases, setCases] = useState([]);
  const [form, setForm] = useState({
    docketNo: "",
    dateFiled: "",
    complainant: "",
    complainantAddress: "",
    respondent: "",
    respondentAddress: "",
    nature: "",
    status: "Mediation",
    certificateType: "",
  });
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("kpCases")) || [];
    setCases(saved);
  }, []);

  const saveCase = () => {
    const updated = [
      ...cases,
      {
        ...form,
        invitations: initInvitations(),
        hearings: initHearings(),
        conciliation: initConciliation(),
      },
    ];
    setCases(updated);
    localStorage.setItem("kpCases", JSON.stringify(updated));
    alert("Case filed!");
  };

  const initInvitations = () => ({
    first: { attempt1: "", attempt2: "", attempt3: "", status: "" },
    second: { attempt1: "", attempt2: "", attempt3: "", status: "" },
    third: { attempt1: "", attempt2: "", attempt3: "", status: "" },
  });

  const initHearings = () => ({
    first: { notice: "", date: "", status: "" },
    second: { notice: "", date: "", status: "" },
    third: { notice: "", date: "", status: "" },
  });

  const initConciliation = () => ({
    first: { notice: "", date: "", status: "" },
    second: { notice: "", date: "", status: "" },
    third: { notice: "", date: "", status: "" },
  });

  const updateCase = (index, updatedCase) => {
    const updated = [...cases];
    updated[index] = updatedCase;

    // Auto Certificate Logic
    if (
      updatedCase.hearings.first.status === "Absent Respondent" &&
      updatedCase.hearings.second.status === "Absent Respondent" &&
      updatedCase.hearings.third.status === "Absent Respondent"
    ) {
      updatedCase.certificateType = "bar-counterclaim";
    } else if (
      updatedCase.hearings.first.status === "Absent Complainant" &&
      updatedCase.hearings.second.status === "Absent Complainant" &&
      updatedCase.hearings.third.status === "Absent Complainant"
    ) {
      updatedCase.certificateType = "bar-action";
    } else if (
      updatedCase.conciliation.third.status === "Failed"
    ) {
      updatedCase.certificateType = "CFA";
    }

    setCases(updated);
    localStorage.setItem("kpCases", JSON.stringify(updated));
  };

const printCertificate = (item) => {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
      <head>
        <title>KP Certificate</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 50px;
            background: url("${window.location.origin + hojBg}") no-repeat center center fixed;
            background-size: cover;
            position: relative;
            color: white; /* makes text readable on dark */
          }
          body::before {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.5); /* darkness overlay */
            z-index: -1;
          }
          h2, h3 { text-align: center; margin: 0; }
          .header { text-align: center; margin-bottom: 20px; }
          .section { margin-top: 20px; }
          .signatures { margin-top: 60px; display: flex; justify-content: space-between; }
          .sign { text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <h3>Republic of the Philippines</h3>
          <h3>Office of the Lupon Tagapamayapa</h3>
          <h2><b>
            ${
              item.certificateType === "bar-action"
                ? "CERTIFICATION TO BAR ACTION"
                : item.certificateType === "bar-counterclaim"
                ? "CERTIFICATION TO BAR COUNTERCLAIM"
                : "CERTIFICATE TO FILE ACTION (CFA)"
            }
          </b></h2>
        </div>

        <div class="section">
          <p><b>Docket No.:</b> ${item.docketNo}</p>
          <p><b>Date Filed:</b> ${item.dateFiled}</p>
          <p><b>Nature of Case:</b> ${item.nature}</p>
        </div>

        <div class="section">
          <p><b>Complainant/s:</b> ${item.complainant}, ${item.complainantAddress}</p>
          <p><b>Respondent/s:</b> ${item.respondent}, ${item.respondentAddress}</p>
        </div>

        <div class="section">
          <p>
            ${
              item.certificateType === "bar-action"
                ? `This certifies that complainant/s ${item.complainant} failed to appear without justifiable reason and is/are barred from filing an action in court.`
                : item.certificateType === "bar-counterclaim"
                ? `This certifies that respondent/s ${item.respondent} failed to appear without justifiable reason and is/are barred from filing a counterclaim in court.`
                : `This certifies that the mediation/conciliation failed, hence parties are issued this CFA.`
            }
          </p>
        </div>

        <div class="signatures">
          <div class="sign">
            _______________________<br />
            Pangkat Secretary
          </div>
          <div class="sign">
            _______________________<br />
            Pangkat Chairman
          </div>
        </div>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
};



  return (
    <div style={{ padding: "20px" }}>
      <h2>KP / Lupon Case Monitoring System</h2>

      {/* Filing Form */}
      <div style={{ marginBottom: "20px", border: "1px solid #aaa", padding: "10px" }}>
        <h3>File New Case</h3>
        <input placeholder="Docket No." value={form.docketNo} onChange={(e) => setForm({ ...form, docketNo: e.target.value })} /><br />
        <input type="date" value={form.dateFiled} onChange={(e) => setForm({ ...form, dateFiled: e.target.value })} /><br />
        <input placeholder="Complainant" value={form.complainant} onChange={(e) => setForm({ ...form, complainant: e.target.value })} /><br />
        <input placeholder="Complainant Address" value={form.complainantAddress} onChange={(e) => setForm({ ...form, complainantAddress: e.target.value })} /><br />
        <input placeholder="Respondent" value={form.respondent} onChange={(e) => setForm({ ...form, respondent: e.target.value })} /><br />
        <input placeholder="Respondent Address" value={form.respondentAddress} onChange={(e) => setForm({ ...form, respondentAddress: e.target.value })} /><br />
        <input placeholder="Nature of Case" value={form.nature} onChange={(e) => setForm({ ...form, nature: e.target.value })} /><br />
        <button onClick={saveCase}>Save Case</button>
      </div>

      {/* Case List */}
      <h3>Saved Cases</h3>
      {cases.map((c, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <div onClick={() => setOpenIndex(openIndex === i ? null : i)} style={{ cursor: "pointer" }}>
            <b>Docket No:</b> {c.docketNo} | <b>Complainant:</b> {c.complainant} | <b>Respondent:</b> {c.respondent} | <b>Status:</b> {c.status}
          </div>

          {openIndex === i && (
            <div style={{ marginTop: "10px" }}>
              {/* Invitations */}
              <h4>Schedule of Invitation Dialogue</h4>
              {Object.keys(c.invitations).map((invKey) => (
                <div key={invKey}>
                  <b>{invKey} Invitation</b><br />
                  {Object.keys(c.invitations[invKey]).map((field) =>
                    field !== "status" ? (
                      <input
                        key={field}
                        type="date"
                        value={c.invitations[invKey][field]}
                        onChange={(e) => {
                          const updated = { ...c };
                          updated.invitations[invKey][field] = e.target.value;
                          updateCase(i, updated);
                        }}
                      />
                    ) : (
                      <select
                        value={c.invitations[invKey].status}
                        onChange={(e) => {
                          const updated = { ...c };
                          updated.invitations[invKey].status = e.target.value;
                          updateCase(i, updated);
                        }}
                      >
                        <option value="">Select Status</option>
                        <option>Served</option>
                        <option>Unserved</option>
                      </select>
                    )
                  )}
                  <br />
                </div>
              ))}

              {/* Hearings with PB */}
              <h4>Mediation Stage (Punong Barangay)</h4>
              {Object.keys(c.hearings).map((hKey) => (
                <div key={hKey}>
                  <b>{hKey} Hearing</b><br />
                  <input
                    type="date"
                    value={c.hearings[hKey].date}
                    onChange={(e) => {
                      const updated = { ...c };
                      updated.hearings[hKey].date = e.target.value;
                      updateCase(i, updated);
                    }}
                  />
                  <select
                    value={c.hearings[hKey].status}
                    onChange={(e) => {
                      const updated = { ...c };
                      updated.hearings[hKey].status = e.target.value;
                      updateCase(i, updated);
                    }}
                  >
                    <option value="">Select Status</option>
                    <option>Amicable Settlement</option>
                    <option>Proceed to Conciliation</option>
                    <option>Absent Complainant</option>
                    <option>Absent Respondent</option>
                  </select>
                  <br />
                </div>
              ))}

              {/* Conciliation */}
              <h4>Conciliation Stage (Pangkat Members)</h4>
              {Object.keys(c.conciliation).map((hKey) => (
                <div key={hKey}>
                  <b>{hKey} Hearing</b><br />
                  <input
                    type="date"
                    value={c.conciliation[hKey].date}
                    onChange={(e) => {
                      const updated = { ...c };
                      updated.conciliation[hKey].date = e.target.value;
                      updateCase(i, updated);
                    }}
                  />
                  <select
                    value={c.conciliation[hKey].status}
                    onChange={(e) => {
                      const updated = { ...c };
                      updated.conciliation[hKey].status = e.target.value;
                      updateCase(i, updated);
                    }}
                  >
                    <option value="">Select Status</option>
                    <option>Amicable Settlement</option>
                    <option>Schedule Next Hearing</option>
                    <option>Failed</option>
                  </select>
                  <br />
                </div>
              ))}

              {/* Print */}
              <button onClick={() => printCertificate(c)} style={{ marginTop: "10px" }}>
                Print Certificate
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
 