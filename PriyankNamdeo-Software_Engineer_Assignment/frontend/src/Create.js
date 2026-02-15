import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:8080/api/incidents";

export default function Create() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    service: "",
    severity: "SEV3",
    status: "OPEN",
    owner: "",
    summary: ""
  });

  const [error, setError] = useState("");

  const submit = () => {
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    if (!form.service.trim()) {
      setError("Service is required");
      return;
    }

    setError("");

    axios
      .post(API, form)
      .then(() => {
        alert("Incident created successfully");
        navigate("/");
      })
      .catch(() => {
        setError("Something went wrong");
      });
  };

  return (
    <div style={{ maxWidth: 700 }}>
      <h2>Incident Tracker</h2>
      <hr />

      <h3>Create New Incident</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Title */}
      <div style={{ marginBottom: 10 }}>
        <label><strong>Title</strong></label>
        <br />
        <input
          style={{ width: "100%" }}
          placeholder="Issue Title..."
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
      </div>

      {/* Service */}
      <div style={{ marginBottom: 10 }}>
        <label><strong>Service</strong></label>
        <br />
        <input
          style={{ width: "100%" }}
          placeholder="Select Service"
          value={form.service}
          onChange={e => setForm({ ...form, service: e.target.value })}
        />
      </div>

      {/* Severity Radio Buttons */}
      <div style={{ marginBottom: 10 }}>
        <label><strong>Severity</strong></label>
        <br />
        {["SEV1", "SEV2", "SEV3", "SEV4"].map(sev => (
          <label key={sev} style={{ marginRight: 15 }}>
            <input
              type="radio"
              name="severity"
              value={sev}
              checked={form.severity === sev}
              onChange={e =>
                setForm({ ...form, severity: e.target.value })
              }
            />
            {sev}
          </label>
        ))}
      </div>

      {/* Status Dropdown */}
      <div style={{ marginBottom: 10 }}>
        <label><strong>Status</strong></label>
        <br />
        <select
          style={{ width: "100%" }}
          value={form.status}
          onChange={e => setForm({ ...form, status: e.target.value })}
        >
          <option>OPEN</option>
          <option>MITIGATED</option>
          <option>RESOLVED</option>
        </select>
      </div>

      {/* Assigned To */}
      <div style={{ marginBottom: 10 }}>
        <label><strong>Assigned To</strong></label>
        <br />
        <input
          style={{ width: "100%" }}
          placeholder="Optional"
          value={form.owner}
          onChange={e => setForm({ ...form, owner: e.target.value })}
        />
      </div>

      {/* Summary */}
      <div style={{ marginBottom: 15 }}>
        <label><strong>Summary</strong></label>
        <br />
        <textarea
          rows="4"
          style={{ width: "100%" }}
          placeholder="Describe the incident..."
          value={form.summary}
          onChange={e => setForm({ ...form, summary: e.target.value })}
        />
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={submit}>Create Incident</button>

        <Link to="/">
          <button>Cancel</button>
        </Link>
      </div>
    </div>
  );
}
