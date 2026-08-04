import "./About.css";

function About() {
  return (
    <div className="about-container">

      {/* Header */}
      <div className="about-header">
        <h1>About AcadBridge</h1>
        <p>
          Empowering students through collaborative learning, secure knowledge
          sharing, and academic excellence.
        </p>
      </div>

      {/* Platform Overview */}
      <div className="about-section">
        <h2>Platform Overview</h2>

        <p>
          &nbsp; &nbsp; &nbsp; &nbsp; AcadBridge is a centralized academic knowledge-sharing platform that enables students to securely access, upload, and manage academic and career resources. Verified student access ensures a trusted and secure community. The platform includes features such as bookmarking, announcements, personalized profiles, and an admin dashboard for efficient resource management. Gamification through contribution points, badges, and a Hall of Fame leaderboard encourages active participation and collaborative learning, helping preserve valuable knowledge for future batches.
       </p>
      </div>

      {/* Mission */}
      <div className="about-section">
        <h2>Our Mission</h2>

        <p>
          Our mission is to create a collaborative learning ecosystem where
          students contribute knowledge, help one another, and build a
          continuously growing digital library that benefits every batch.
        </p>
      </div>

      {/* Features */}
      <div className="about-section">
        <h2>What We Offer</h2>

        <div className="about-cards">

          <div className="about-card">
            <h3>Academic Resources</h3>
            <p>
              Access notes, lab manuals, assignments, previous papers, and
              project documentation organized department-wise.
            </p>
          </div>

          <div className="about-card">
            <h3>Career Resources</h3>
            <p>
              Placement materials, aptitude preparation, interview experiences,
              resume templates, and company-specific resources.
            </p>
          </div>

          <div className="about-card">
            <h3>Resource Sharing</h3>
            <p>
              Students can upload useful study materials to help juniors and
              peers learn effectively.
            </p>
          </div>

          <div className="about-card">
            <h3>Secure Access</h3>
            <p>
              Only verified students receive access, ensuring a trusted and
              authentic learning community.
            </p>
          </div>

          <div className="about-card">
            <h3>Rewards & Recognition</h3>
            <p>
              Earn contribution points, badges, and leaderboard positions by
              sharing valuable resources.
            </p>
          </div>

          <div className="about-card">
            <h3>Announcements</h3>
            <p>
              Stay updated with important academic notifications, placement
              drives, and newly uploaded resources.
            </p>
          </div>

        </div>
      </div>

      {/* Why Choose */}
      <div className="about-section">
        <h2>Why Choose AcadBridge?</h2>

        <div className="about-cards">

          <div className="about-card">
            <h3>One Platform</h3>
            <p>
              Academic and placement resources are available in one centralized
              system.
            </p>
          </div>

          <div className="about-card">
            <h3>Easy Access</h3>
            <p>
              Quickly search and discover resources using categories and
              filters.
            </p>
          </div>

          <div className="about-card">
            <h3>Collaborative Learning</h3>
            <p>
              Seniors share knowledge while juniors gain valuable learning
              materials.
            </p>
          </div>

          <div className="about-card">
            <h3>Quality Assurance</h3>
            <p>
              Every uploaded resource is reviewed by administrators before
              becoming available to students.
            </p>
          </div>

        </div>
      </div>

      {/* Vision */}
      <div className="about-section">
        <h2>Our Vision</h2>

        <p>
          We envision AcadBridge becoming a comprehensive digital academic hub
          where every student can easily access trusted learning materials,
          contribute knowledge, and prepare for successful careers.
        </p>
      </div>

      {/* Security */}
      <div className="about-section">
        <h2>Security & Trust</h2>

        <p>
          AcadBridge follows a secure verification process where only approved
          students can access the platform. Resources undergo administrator
          review to maintain quality, reliability, and authenticity.
        </p>
      </div>

      {/* Future Enhancements */}
      <div className="about-section">
        <h2>Future Enhancements</h2>

        <ul className="future-list" style ={{lineHeight: "1.8", marginLeft: "15px"}}>
          <li>AI-powered resource recommendations</li>
          <li>Resource ratings and reviews</li>
          <li>Student discussion forum</li>
          <li>Contribution analytics dashboard</li>
          <li>Cloud storage integration</li>
          <li>Email notifications for new uploads</li>
          <li>Mobile responsive improvements</li>
          <li>Advanced search with smart filters</li>
        </ul>
      </div>

      {/* Closing */}
      <div className="about-section">
        <h2>💙 Join Our Learning Community</h2>

        <p>
          AcadBridge is more than just a resource repository, it is a community
          where students learn, collaborate, and grow together by sharing
          knowledge and supporting one another.
        </p>

        <blockquote className="about-quote">
          "Knowledge grows when it is shared. Together, we build a stronger
          academic community."
        </blockquote>
      </div>

    </div>
  );
}

export default About;