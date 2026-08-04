import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <h1>Welcome to AcadBridge</h1>

          <h2>
            Where Knowledge Lives On...
          </h2>

          <p>
          A centralized academic resource-sharing
          platform developed to connect students across different batches,
          departments, and academic years. It provides a secure environment
          where verified students can upload, access, and share valuable
          academic and career resources. Instead of searching through multiple platforms, students can find
          everything in one place from lecture notes and previous question
          papers to interview experiences and placement preparation materials.
          </p>

          <div className="hero-buttons">

            {!token ? (
              <>
                <Link to="/request-access">
                  <button className="btn-primary">
                    Request Access
                  </button>
                </Link>

                <Link to="/login">
                  <button className="btn-secondary">
                    Login
                  </button>
                </Link>
              </>
            ) : role === "admin" ? (
              <Link to="/admin-dashboard">
                <button className="btn-primary">
                  Go to Admin Dashboard
                </button>
              </Link>
            ) : (
              <Link to="/dashboard">
                <button className="btn-primary">
                  Go to Dashboard
                </button>
              </Link>
            )}

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="features">

        <h2>Why Choose AcadBridge?</h2>

        <div className="feature-cards">

          <div className="card">
            <h3>Resource Repository</h3>
            <p>
              Access well-organized notes, previous papers,
              lab manuals and study materials.
            </p>
          </div>

          <div className="card">
            <h3>Upload Resources</h3>
            <p>
              Share useful academic content with students
              across different batches.
            </p>
          </div>

          <div className="card">
            <h3>Smart Search</h3>
            <p>
              Find study materials instantly using
              keywords and categories.
            </p>
          </div>

          <div className="card">
            <h3>Verified Access</h3>
            <p>
              Only approved students can access the
              platform ensuring security.
            </p>
          </div>

        </div>

      </section>

      {/* How it Works - Show only before login */}

{!token && (
  <section className="workflow">

    <h2>How It Works</h2>

    <div className="steps">

      <div className="step">
        <h3>1️⃣</h3>
        <p>Submit Request Access</p>
      </div>

      <div className="step">
        <h3>2️⃣</h3>
        <p>Admin Verification</p>
      </div>

      <div className="step">
        <h3>3️⃣</h3>
        <p>Login Securely</p>
      </div>

      <div className="step">
        <h3>4️⃣</h3>
        <p>Share & Learn</p>
      </div>

    </div>

  </section>
)}
      {/* Statistics */}
      <section className="stats">

        <div className="stat-box">
          <h2>600+</h2>
          <p>Resources</p>
        </div>

        <div className="stat-box">
          <h2>350+</h2>
          <p>Students</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <p>Faculty Contributors</p>
        </div>

        <div className="stat-box">
          <h2>8</h2>
          <p>Departments</p>
        </div>

      </section>

      {/* CTA */}
      <section className="cta">

        <h2>Join the AcadBridge Community</h2>

        <p>
          Learn, Share and Grow together through verified academic
          collaboration.
        </p>

        {!token ? (
          <Link to="/request-access">
            <button className="btn-primary">
              Apply for Access
            </button>
          </Link>
        ) : role === "admin" ? (
          <Link to="/admin-dashboard">
            <button className="btn-primary">
              Go to Admin Dashboard
            </button>
          </Link>
        ) : (
          <Link to="/dashboard">
            <button className="btn-primary">
              Go to Dashboard
            </button>
          </Link>
        )}

      </section>
    </>
  );
}

export default Home;