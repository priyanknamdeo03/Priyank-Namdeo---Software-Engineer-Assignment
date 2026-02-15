import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API = "http://localhost:8080/api/incidents";

export default function List() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleSeverity = sev => {
    setSeverity(prev =>
      prev.includes(sev)
        ? prev.filter(s => s !== sev)
        : [...prev, sev]
    );
  };

  const fetchData = () => {
    setLoading(true);
    axios
      .get(API, {
        params: {
          page,
          size: 10,
          search: search || undefined,
          status: status || undefined,
          severity: severity.length === 1 ? severity[0] : undefined
        }
      })
      .then(res => {
        setData(res.data.content);
        setTotalPages(res.data.totalPages);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Incident Tracker</h2>
        <Link to="/create">
          <button>New Incident</button>
        </Link>
      </div>

      {/* Filters */}
      <div style={{ marginBottom: 10 }}>
        <strong>Service</strong>{" "}
        {["SEV1", "SEV2", "SEV3", "SEV4"].map(sev => (
          <label key={sev} style={{ marginLeft: 10 }}>
            <input
              type="checkbox"
              checked={severity.includes(sev)}
              onChange={() => toggleSeverity(sev)}
            />
            {sev}
          </label>
        ))}
      </div>

      <div style={{ marginBottom: 10 }}>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option>OPEN</option>
          <option>MITIGATED</option>
          <option>RESOLVED</option>
        </select>

        <input
          style={{ marginLeft: 10 }}
          placeholder="Search title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button style={{ marginLeft: 10 }} onClick={() => { setPage(0); fetchData(); }}>
          Filter
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table width="100%" border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Title</th>
              <th>Service</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {data.map(i => (
              <tr key={i.id}>
                <td>
                  <Link to={`/incident/${i.id}`}>{i.title}</Link>
                </td>
                <td>{i.service}</td>
                <td>{i.severity}</td>
                <td>{i.status}</td>
                <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                <td>{i.owner || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Pagination */}
      <div style={{ marginTop: 10 }}>
        <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>
          {"<<"}
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page + 1} of {totalPages}
        </span>

        <button disabled={page + 1 >= totalPages} onClick={() => setPage(p => p + 1)}>
          {">>"}
        </button>
      </div>
    </div>
  );
}
