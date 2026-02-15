import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";

const API = "http://localhost:8080/api/incidents";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get(`${API}/${id}`)
      .then(res => setIncident(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  const saveChanges = () => {
    setSaving(true);
    axios
      .patch(`${API}/${id}`, {
        status: incident.status,
        owner: incident.owner,
        summary: incident.summary
      })
      .then(() => {
        alert("Incident updated successfully");
        navigate("/");
      })
      .finally(() => setSaving(false));
  };

  if (loading) return <p>Loading incident...</p>;
  if (!incident) return <p>Incident not found</p>;

  return (
    <div style={{ maxWidth: 700 }}>
      {/* Header */}
      <h2>Incident Tracker</h2>
      <hr />

      {/* Title */}
      <h3>{incident.title}</h3>

      {/* Meta Info */}
      <p>
        <strong>Service:</strong> {incident.service}
      </p>

      <p>
        <strong>Occurred At:</strong>{" "}
        {new Date(incident.createdAt).toLocaleDateString()}
      </p>

      {/* Severity (read-only like PDF) */}
      <div style={{ marginBottom: 10 }}>
        <label>
          <strong>Severity:</strong>{" "}
        </label>
        <select value={incident.severity} disabled>
          <option>{incident.severity}</option>
        </select>
      </div>

      {/* Status */}
      <div style={{ marginBottom: 10 }}>
        <label>
          <strong>Status:</strong>{" "}
        </label>
        <select
          value={incident.status}
          onChange={e =>
            setIncident({ ...incident, status: e.target.value })
          }
        >
          <option>OPEN</option>
          <option>MITIGATED</option>
          <option>RESOLVED</option>
        </select>
      </div>

      {/* Owner */}
      <div style={{ marginBottom: 10 }}>
        <label>
          <strong>Assigned To:</strong>{" "}
        </label>
        <input
          type="text"
          placeholder="Optional"
          value={incident.owner || ""}
          onChange={e =>
            setIncident({ ...incident, owner: e.target.value })
          }
        />
      </div>

      {/* Summary */}
      <div style={{ marginBottom: 15 }}>
        <label>
          <strong>Summary:</strong>
        </label>
        <br />
        <textarea
          rows="4"
          style={{ width: "100%" }}
          placeholder="Describe the incident..."
          value={incident.summary || ""}
          onChange={e =>
            setIncident({ ...incident, summary: e.target.value })
          }
        />
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={saveChanges} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>

        <Link to="/">
          <button>Cancel</button>
        </Link>
      </div>
    </div>
  );
}
