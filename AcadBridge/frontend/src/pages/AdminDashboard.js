
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);

  // Pending Access Requests
  const [requests, setRequests] = useState([]);

  // Registered Users
  const [users, setUsers] = useState([]);

  // Temporary Resources (replace with backend API later)
 const [resources, setResources] = useState([]);
  // ================= Fetch Pending Requests =================

  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/access-requests",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= Fetch All Users =================

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= Fetch Pending Resources =================

const fetchResources = async () => {
  try {

    const res = await axios.get(
      "http://localhost:5000/api/admin/resources",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setResources(res.data);

  } catch (err) {

    console.log(err);

  }
};

  // ================= Initial Load =================

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

     await fetchRequests();
await fetchUsers();
await fetchResources();

      setLoading(false);
    };

    loadData();
  }, []);

  // ================= Approve Student =================

  const approveStudent = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Student approved successfully ✅");

      await fetchRequests();
      await fetchUsers();
    } catch (err) {
      console.log(err);
      alert("Approval Failed");
    }
  };

  // ================= Reject Student =================

  const rejectStudent = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/reject/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Student rejected ❌");

      await fetchRequests();
      await fetchUsers();
    } catch (err) {
      console.log(err);
      alert("Rejection Failed");
    }
  };

  // ================= Approve Resource =================

  const approveResource = async (id) => {
  try {

    await axios.put(
      `http://localhost:5000/api/admin/resources/approve/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Resource Approved ✅");

    await fetchResources();

  } catch (err) {

    console.log(err);
    alert("Failed to approve resource");

  }
};

  // ================= Reject Resource =================

const rejectResource = async (id) => {
  try {

    await axios.put(
      `http://localhost:5000/api/admin/resources/reject/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Resource Rejected ❌");

    await fetchResources();

  } catch (err) {

    console.log(err);
    alert("Failed to reject resource");

  }
};

  return (
    <div className="admin-dashboard">

      <Link to="/" className="home-btn">
        ← Back to Home
      </Link>

      <h1>Admin Dashboard</h1>

      {/* Statistics */}

      <div className="stats-container">

        <div className="stat-card">
          <h2>{loading ? "--" : requests.length}</h2>
          <p>Pending Requests</p>
        </div>

        <div className="stat-card">
          <h2>{users.length}</h2>
          <p>Registered Users</p>
        </div>

        <div className="stat-card">
          <h2>{resources.length}</h2>
          <p>Pending Resources</p>
        </div>

      </div>
            {/* ================= Student Access Requests ================= */}

      <h2>Student Access Requests</h2>

      {loading ? (
        <div className="loading">
          Fetching Student Requests...
        </div>
      ) : requests.length === 0 ? (
        <p>No pending requests.</p>
      ) : (
        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Roll No</th>
              <th>Department</th>
              <th>Year</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {requests.map((student) => (

              <tr key={student._id}>

                <td>{student.fullName}</td>

                <td>{student.collegeEmail}</td>

                <td>{student.rollNumber}</td>

                <td>{student.department}</td>

                <td>{student.year}</td>

                <td>

                  <button
                    className="approve-btn"
                    onClick={() => approveStudent(student._id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => rejectStudent(student._id)}
                  >
                    Reject
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>
      )}

      {/* ================= All Registered Users ================= */}

      <h2 style={{ marginTop: "50px" }}>
        All Registered Users
      </h2>

      {users.length === 0 ? (

        <p>No registered users found.</p>

      ) : (

        <table>

          <thead>

            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Roll No</th>
              <th>Department</th>
              <th>Year</th>
              <th>Role</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user._id}>

                <td>{user.fullName}</td>

                <td>{user.collegeEmail}</td>

                <td>{user.rollNumber || "-"}</td>

                <td>{user.department || "-"}</td>

                <td>{user.year || "-"}</td>

                <td>{user.role}</td>

                <td>
                  <span
                    style={{
                      backgroundColor: "#28a745",
                      color: "#fff",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    Active
                  </span>
                </td>

              </tr>

            ))}

          </tbody>

        </table>
      )}

      {/* ================= Pending Resources ================= */}

      <h2 style={{ marginTop: "50px" }}>
        Pending Resources
      </h2>

      {resources.length === 0 ? (

        <p>No pending resources.</p>

      ) : (

        <table>

          <thead>

            <tr>
  <th>Type</th>
  <th>Title</th>
  <th>Details</th>
  <th>Category</th>
  <th>Uploaded By</th>
  <th>Action</th>
  <th>File</th>
</tr>

          </thead>

          <tbody>

            {resources.map((resource) => (

              <tr key={resource._id}>

  <td>
    {resource.resourceType === "academics"
      ? "📘 Academics"
      : "💼 Career"}
  </td>

  <td>{resource.title}</td>

  <td>

    {resource.resourceType === "academics" ? (

      <>
        <div><strong>Subject:</strong> {resource.subject}</div>
        <div><strong>Department:</strong> {resource.department}</div>
        <div><strong>Semester:</strong> {resource.semester}</div>
      </>

    ) : (

      <>
        <div><strong>Company:</strong> {resource.company}</div>
        <div><strong>Role:</strong> {resource.role}</div>
        <div><strong>Experience:</strong> {resource.experienceType}</div>
      </>

    )}

  </td>

  <td>{resource.category}</td>

  <td>{resource.uploadedBy.fullName}</td>

  <td>

    <button
      className="approve-btn"
      onClick={() => approveResource(resource._id)}
    >
      Approve
    </button>

    <button
      className="reject-btn"
      onClick={() => rejectResource(resource._id)}
    >
      Reject
    </button>

  </td>
  <td>
  <a
    href={resource.fileUrl}
    target="_blank"
    rel="noreferrer"
  >
    View File
  </a>
</td>

</tr>

            ))}

          </tbody>

        </table>
      )}
          </div>
  );
}

export default AdminDashboard;