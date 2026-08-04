import api from "../services/api";
import "./StudentDashboard.css";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function StudentDashboard() {
  const location = useLocation();

  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
const [search, setSearch] = useState("");

  const userName = user.fullName || "Student";

  const [editMode, setEditMode] = useState(false);

  const [profileForm, setProfileForm] = useState({
  fullName: "",
  phoneNumber: "",
  bio: "",
  linkedin: "",
  github: "",
  portfolio: "",
});
const [uploadForm, setUploadForm] = useState({
  resourceType: "academics",

  title: "",
  description: "",

  // Academics
  subject: "",
  department: "",
  year: "",
  semester: "",

  // Career
  company: "",
  role: "",
  experienceType: "",

  category: "",

  file: null,
});

  const [active, setActive] = useState(
  localStorage.getItem("activeTab") || "dashboard"
);;
  const [resourceType, setResourceType] = useState(
  localStorage.getItem("resourceType") || "academics"
);


const handleChange = (e) => {
  setProfileForm({
    ...profileForm,
    [e.target.name]: e.target.value,
  });
};

const handleViewResource = (id) => {

    navigate(`/resource/${id}`);

};


const handleUploadChange = (e) => {

  const { name, value, files } = e.target;

  setUploadForm((prev) => ({
    ...prev,
    [name]: files ? files[0] : value,
  }));

};
const handleUploadResource = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("resourceType", uploadForm.resourceType);
    formData.append("title", uploadForm.title);
    formData.append("description", uploadForm.description);
    formData.append("category", uploadForm.category);

    // Academic fields
    if (uploadForm.resourceType === "academics") {
      formData.append("subject", uploadForm.subject);
      formData.append("department", uploadForm.department);
      formData.append("year", uploadForm.year);
      formData.append("semester", uploadForm.semester);
    }

    // Career fields
    if (uploadForm.resourceType === "career") {
      formData.append("company", uploadForm.company);
      formData.append("role", uploadForm.role);
      formData.append("experienceType", uploadForm.experienceType);
    }

    formData.append("file", uploadForm.file);

    const response = await api.post(
      "/resources/upload",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert(response.data.message);

    setUploadForm({
      resourceType: "academics",

      title: "",
      description: "",

      subject: "",
      department: "",
      year: "",
      semester: "",

      company: "",
      role: "",
      experienceType: "",

      category: "",

      file: null,
    });

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Upload Failed"
    );
  }
};
useEffect(() => {
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(response.data.user);
      setProfileForm({
  fullName: response.data.user.fullName || "",
  phoneNumber: response.data.user.phoneNumber || "",
  bio: response.data.user.bio || "",
  linkedin: response.data.user.linkedin || "",
  github: response.data.user.github || "",
  portfolio: response.data.user.portfolio || "",
});

    } catch (error) {
      console.error("Error fetching profile:", error);

      if (error.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/";
      }
    }
  };

  fetchProfile();
}, []);

useEffect(() => {

  const fetchResources = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get(
        "/resources/approved",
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

  fetchResources();

}, []);
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    if (params.get("tab") === "profile") {
      setActive("profile");
    }
  }, [location]);
  useEffect(() => {
  localStorage.setItem("activeTab", active);
}, [active]);
useEffect(() => {
  localStorage.setItem("resourceType", resourceType);
}, [resourceType]);
const handleUpdateProfile = async () => {
  try {

    const token = localStorage.getItem("token");

    const response = await api.put(
      "/auth/profile",
      profileForm,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setUser(response.data.user);

    setEditMode(false);

    alert("Profile Updated Successfully!");

  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to update profile"
    );
  }
};
const filteredResources = resources.filter((resource) => {

    if (resource.resourceType !== resourceType)
        return false;

    const keyword = search.toLowerCase();

    if (resourceType === "academics") {

        return (

            resource.title?.toLowerCase().includes(keyword) ||

            resource.subject?.toLowerCase().includes(keyword) ||

            resource.department?.toLowerCase().includes(keyword) ||

            resource.category?.toLowerCase().includes(keyword)

        );

    }

    return (

        resource.title?.toLowerCase().includes(keyword) ||

        resource.company?.toLowerCase().includes(keyword) ||

        resource.role?.toLowerCase().includes(keyword) ||

        resource.experienceType?.toLowerCase().includes(keyword) 

        //resource.category?.toLowerCase().includes(keyword)

    );

});
  return (
    <div className="dashboard-container">

      {/* Sidebar */}

      <div className="sidebar">

        <h2>AcadBridge</h2>

        <button
          className={active === "dashboard" ? "active-sidebar" : ""}
          onClick={() => setActive("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={active === "upload" ? "active-sidebar" : ""}
          onClick={() => setActive("upload")}
        >
          Upload Resource
        </button>

        <button
          className={active === "bookmarks" ? "active-sidebar" : ""}
          onClick={() => setActive("bookmarks")}
        >
          Bookmarks
        </button>

        <button
          className={active === "announcements" ? "active-sidebar" : ""}
          onClick={() => setActive("announcements")}
        >
          Announcements
        </button>

        <button
          className={active === "profile" ? "active-sidebar" : ""}
          onClick={() => setActive("profile")}
        >
          Profile
        </button>

      </div>

      {/* Main Content */}

      <div className="main-content">

        {active === "dashboard" && (
          <>

            <h1>Welcome, {userName} 👋</h1>

            <p>
              Access academic and career resources from one place.
            </p>



            {/* Dashboard Tabs */}

            <div className="dashboard-tabs">

              <button
                className={resourceType === "academics" ? "active-tab" : ""}
                onClick={() => setResourceType("academics")}
              >
                Academics
              </button>

              <button
                className={resourceType === "career" ? "active-tab" : ""}
                onClick={() => setResourceType("career")}
              >
                Career
              </button>

            </div>

            {/* Filters only for Academics */}


              {/* Search Bar */}

<div className="filter-bar">
  <input
    type="text"
    placeholder={
  resourceType === "academics"
    ? "Search Academic Resources..."
    : "Search Career Resources..."
}
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

{/* Resource List */}

<div className="resource-grid">

  {filteredResources.length === 0 ? (

    <p className="no-resource">
      No {resourceType} resources found.
    </p>

  ) : (

    filteredResources.map((resource) => (

      <div
        key={resource._id}
        className="resource-card"
      >

        <h3>{resource.title}</h3>

        <p>{resource.description}</p>

        {/* Academic Resources */}

        {resource.resourceType === "academics" ? (

          <>

            <p>
              <strong>Subject:</strong> {resource.subject}
            </p>

            <p>
              <strong>Department:</strong> {resource.department}
            </p>

            <p>
              <strong>Year:</strong> {resource.year}
            </p>

            <p>
              <strong>Semester:</strong> {resource.semester}
            </p>

            <p>
              <strong>Category:</strong> {resource.category}
            </p>

          </>

        ) : (

          <>
            {/* Career Resources */}

            <p>
              <strong>Company:</strong>{" "}
              {resource.company}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {resource.role}
            </p>

            <p>
              <strong>Experience:</strong>{" "}
              {resource.experienceType}
            </p>

            {/* <p>
              <strong>Category:</strong>{" "}
              {resource.category}
            </p> */}

          </>

        )}

        <button
          onClick={() => handleViewResource(resource._id)}
        >
          View
        </button>

      </div>

    ))

  )}

</div>
           {/* Hall of Fame */}

            <div className="hall-of-fame">

              <div className="section-header">

                <h2>🏆 Hall of Fame</h2>

                <button className="view-btn">
                  View Leaderboard
                </button>

              </div>

              <div className="leaderboard">

                <div className="leader-card gold">
                  <h3>🥇 Harika</h3>
                  <p>Top Contributor</p>
                  <span>560 Points</span>
                </div>

                <div className="leader-card silver">
                  <h3>🥈 Keerthi</h3>
                  <p>Placement Mentor</p>
                  <span>510 Points</span>
                </div>

                <div className="leader-card bronze">
                  <h3>🥉 Preethi</h3>
                  <p>Knowledge Champion</p>
                  <span>470 Points</span>
                </div>

              </div>

            </div>

            {/* Badges */}

            <div className="badge-section">

              <h2>Your Badges</h2>
              <br></br>
              <div className="badge-grid">

                <div className="badge-card">
                  
                  <h4>Top Contributor</h4>
                  <p>50+ Uploads</p>
                </div>

                <div className="badge-card">
                  
                  <h4>Academic Helper</h4>
                  <p>10 Uploads</p>
                </div>

                <div className="badge-card">
                  
                  <h4>Placement Mentor</h4>
                  <p>Career Resources</p>
                </div>

                <div className="badge-card">
                  
                  <h4>First Upload</h4>
                  <p>Unlocked</p>
                </div>

              </div>

            </div>

          </>
        )}


{/* Upload Resource */}
{active === "upload" && (
  <div className="upload-section">
    <h2>📤 Upload Resource</h2>

    <form
  className="upload-form"
  onSubmit={handleUploadResource}
>

  {/* Resource Type */}

  <select
    name="resourceType"
    value={uploadForm.resourceType}
    onChange={handleUploadChange}
  >
    <option value="academics">Academics</option>
    <option value="career">Career</option>
  </select>

  {/* Common Fields */}

  <input
    type="text"
    name="title"
    value={uploadForm.title}
    onChange={handleUploadChange}
    placeholder="Resource Title"
  />

  <textarea
    rows="4"
    name="description"
    value={uploadForm.description}
    onChange={handleUploadChange}
    placeholder="Description"
  />

  {/* ========================= */}
  {/* Academic Upload */}
  {/* ========================= */}

  {uploadForm.resourceType === "academics" && (
    <>

      <input
        type="text"
        name="subject"
        value={uploadForm.subject}
        onChange={handleUploadChange}
        placeholder="Subject"
      />

      <select
        name="department"
        value={uploadForm.department}
        onChange={handleUploadChange}
      >
        <option value="">Department</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
        <option value="EEE">EEE</option>
      </select>

      <select
        name="year"
        value={uploadForm.year}
        onChange={handleUploadChange}
      >
        <option value="">Year</option>
        <option value="1">1st Year</option>
        <option value="2">2nd Year</option>
        <option value="3">3rd Year</option>
        <option value="4">4th Year</option>
      </select>

      <select
        name="semester"
        value={uploadForm.semester}
        onChange={handleUploadChange}
      >
        <option value="">Semester</option>
        <option value="I">I</option>
        <option value="II">II</option>
        <option value="III">III</option>
        <option value="IV">IV</option>
        <option value="V">V</option>
        <option value="VI">VI</option>
        <option value="VII">VII</option>
        <option value="VIII">VIII</option>
      </select>

      <select
        name="category"
        value={uploadForm.category}
        onChange={handleUploadChange}
      >
        <option value="">Category</option>
        <option value="Notes">Notes</option>
        <option value="Previous Papers">Previous Papers</option>
        <option value="Lab Material">Lab Material</option>
        <option value="Books">Books</option>
        <option value="Other">Other</option>
      </select>

    </>
  )}

  {/* ========================= */}
  {/* Career Upload */}
  {/* ========================= */}

  {uploadForm.resourceType === "career" && (
    <>

      <input
        type="text"
        name="company"
        value={uploadForm.company}
        onChange={handleUploadChange}
        placeholder="Company Name"
      />

      <input
        type="text"
        name="role"
        value={uploadForm.role}
        onChange={handleUploadChange}
        placeholder="Job Role"
      />

      <select
        name="experienceType"
        value={uploadForm.experienceType}
        onChange={handleUploadChange}
      >
        <option value="">Experience Type</option>
        <option value="Interview Experience">
          Interview Experience
        </option>
        <option value="Placement Material">
          Placement Material
        </option>
        <option value="Resume">
          Resume
        </option>
        <option value="Aptitude">
          Aptitude
        </option>
        <option value="Other">
          Other
        </option>
      </select>

      <select
        name="category"
        value={uploadForm.category}
        onChange={handleUploadChange}
      >
        <option value="">Category</option>
        <option value="Interview Experience">
          Interview Experience
        </option>
        <option value="Placement Material">
          Placement Material
        </option>
        <option value="Resume">
          Resume
        </option>
        <option value="Aptitude">
          Aptitude
        </option>
        <option value="Other">
          Other
        </option>
      </select>

    </>
  )}

  {/* File */}

  <input
    type="file"
    name="file"
    onChange={handleUploadChange}
  />

  <button type="submit">
    Upload Resource
  </button>

</form>
  </div>
)}

{/* Bookmarks */}
{active === "bookmarks" && (
  <div className="bookmark-section">
    <h2>⭐ Saved Resources</h2>

    <div className="bookmark-grid">

      <div className="bookmark-card">
        <h3>DBMS</h3>
        <p>Semester III</p>
        <button>Open</button>
      </div>

      <div className="bookmark-card">
        <h3>Core</h3>
        <p>Semester IV</p>
        <button>Open</button>
      </div>

      <div className="bookmark-card">
        <h3>Interview Experience</h3>
        <p>TCS Placement</p>
        <button>Open</button>
      </div>

    </div>
  </div>
)} 

{/* Announcements */}
{active === "announcements" && (
  <div className="announcement-section">

    <h2>📢 Latest Announcements</h2>

    <div className="announcement-card">
      <h3>TCS Interview experience</h3>
      <p>
        TCS Interview Experience was uploaded by a student. Check it out for insights!
      </p>
      <span>Posted Today</span>
    </div>

    <div className="announcement-card">
      <h3>New Resources Added</h3>
      <p>
        Core Concepts and DBMS notes are available now.
      </p>
      <span>Posted Yesterday</span>
    </div>

    <div className="announcement-card">
      <h3>Resume Templates</h3>
      <p>
        Resume Templates was uploaded. Check it out and start from today to design you own resume.
      </p>
      <span>Posted 2 days ago</span>
    </div>

  </div>
)}
{/* Profile */}
{active === "profile" && (
  <div className="profile-section">

    <h2>👤 My Profile</h2>

    <div className="profile-card">

      {/* Avatar */}
      <div className="profile-avatar">
  {user.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
</div>

      {/* Details */}
      <div className="profile-details">

        <p>
  <strong>Name:</strong>{" "}
  {editMode ? (
    <input
      type="text"
      name="fullName"
      value={profileForm.fullName}
      onChange={handleChange}
    />
  ) : (
    user.fullName
  )}
</p>

        <p><strong>Email:</strong> {user.collegeEmail}</p>

        <p><strong>Roll Number:</strong> {user.rollNumber || "Not Available"}</p>

        <p><strong>Department:</strong> {user.department || "Not Available"}</p>

        <p><strong>Year:</strong> {user.year || "Not Available"}</p>

        <p><strong>Section:</strong> {user.section || "Not Available"}</p>

        <p>
  <strong>Phone:</strong>{" "}
  {editMode ? (
    <input
      type="text"
      name="phoneNumber"
      value={profileForm.phoneNumber}
      onChange={handleChange}
    />
  ) : (
    user.phoneNumber || "Not Available"
  )}
</p>

        <p><strong>Role:</strong> {user.role}</p>

        <div className="bio-box">
  {editMode ? (
    <textarea
      name="bio"
      value={profileForm.bio}
      onChange={handleChange}
      rows={4}
    />
  ) : (
    user.bio || "No bio added yet."
  )}
</div>
        <hr />

        <h3>🔗 Social Profiles</h3>

        <p>
  <strong>LinkedIn:</strong>{" "}
  {editMode ? (
    <input
      type="text"
      name="linkedin"
      value={profileForm.linkedin}
      onChange={handleChange}
    />
  ) : (
    user.linkedin ? (
      <a
        href={user.linkedin}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Profile
      </a>
    ) : (
      "Not Added"
    )
  )}
</p>
        <p>
  <strong>GitHub:</strong>{" "}
  {editMode ? (
    <input
      type="text"
      name="github"
      value={profileForm.github}
      onChange={handleChange}
    />
  ) : (
    user.github ? (
      <a
        href={user.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Profile
      </a>
    ) : (
      "Not Added"
    )
  )}
</p>
       <p>
  <strong>Portfolio:</strong>{" "}
  {editMode ? (
    <input
      type="text"
      name="portfolio"
      value={profileForm.portfolio}
      onChange={handleChange}
    />
  ) : (
    user.portfolio ? (
      <a
        href={user.portfolio}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit Website
      </a>
    ) : (
      "Not Added"
    )
  )}
</p>

        {editMode ? (
  <button
    className="edit-profile-btn"
    onClick={handleUpdateProfile}
  >
    Save Profile
  </button>
) : (
  <button
    className="edit-profile-btn"
    onClick={() => setEditMode(true)}
  >
    Edit Profile
  </button>
)}

      </div>

    </div>

  </div>
)}
      </div>
    </div>
  );
}

export default StudentDashboard;