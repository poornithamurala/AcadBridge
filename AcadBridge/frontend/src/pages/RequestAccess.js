// import { useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../services/api";
// import "./RequestAccess.css";

// function RequestAccess() {
//   const [form, setForm] =useState({
//     name: "",
//     email: "",
//     rollNo: "",
//     department: "",
//     year: "",
//     section: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("");

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });

//     setMessage("");
//   };

//   const getPasswordStrength = (password) => {
//     if (password.length < 6) return "Weak";

//     const medium =
//       /[A-Za-z]/.test(password) &&
//       /\d/.test(password);

//     const strong =
//       medium &&
//       /[!@#$%^&*(),.?":{}|<>]/.test(password) &&
//       password.length >= 8;

//     if (strong) return "Strong";
//     if (medium) return "Medium";
//     return "Weak";
//   };

//   const passwordStrength = getPasswordStrength(form.password);

//   const handleSubmit = async () => {

//     if (
//       !form.name ||
//       !form.email ||
//       !form.rollNo ||
//       !form.department ||
//       !form.year ||
//       !form.section ||
//       !form.phone ||
//       !form.password ||
//       !form.confirmPassword
//     ) {
//       setMessage("Please fill all fields.");
//       setMessageType("error");
//       return;
//     }

//     if (form.password !== form.confirmPassword) {
//       setMessage("Passwords do not match.");
//       setMessageType("error");
//       return;
//     }

//     if (passwordStrength === "Weak") {
//       setMessage("Please choose a stronger password.");
//       setMessageType("error");
//       return;
//     }

//     try {

//       const response = await api.post("/access/request", {
//         fullName: form.name,
//         collegeEmail: form.email,
//         rollNumber: form.rollNo,
//         department: form.department,
//         year: form.year,
//         section: form.section,
//         phoneNumber: form.phone,
//         password: form.password,
//       });

//       setMessage(response.data.message);
//       setMessageType("success");

//       setForm({
//         name: "",
//         email: "",
//         rollNo: "",
//         department: "",
//         year: "",
//         section: "",
//         phone: "",
//         password: "",
//         confirmPassword: "",
//       });

//     } catch (error) {

//       setMessage(
//         error.response?.data?.message ||
//         "Failed to submit access request."
//       );

//       setMessageType("error");
//     }
//   };

//   return (
//     <div className="request-container">
//       <div className="request-card">

//         <h2>Request Access</h2>

//         <p className="subtitle">
//           Submit your details for administrator verification.
//         </p>

//         {message && (
//           <div className={`message ${messageType}`}>
//             {message}
//           </div>
//         )}

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handleChange}
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="College Email"
//           value={form.email}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="rollNo"
//           placeholder="Roll Number"
//           value={form.rollNo}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="department"
//           placeholder="Department"
//           value={form.department}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="year"
//           placeholder="Year"
//           value={form.year}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="section"
//           placeholder="Section"
//           value={form.section}
//           onChange={handleChange}
//         />

//         <input
//           type="tel"
//           name="phone"
//           placeholder="Phone Number"
//           value={form.phone}
//           onChange={handleChange}
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Create Password"
//           value={form.password}
//           onChange={handleChange}
//         />

//         {form.password && (
//           <p className={`strength ${passwordStrength.toLowerCase()}`}>
//             Password Strength: {passwordStrength}
//           </p>
//         )}

//         <input
//           type="password"
//           name="confirmPassword"
//           placeholder="Confirm Password"
//           value={form.confirmPassword}
//           onChange={handleChange}
//         />

//         <button onClick={handleSubmit}>
//           Submit Request
//         </button>

//         <p className="login-link">
//           Already have access?{" "}
//           <Link to="/login">
//             Login
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// export default RequestAccess;

import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./RequestAccess.css";

function RequestAccess() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNo: "",
    department: "",
    year: "",
    section: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  // Password Rules
  const passwordRules = {
    length: form.password.length >= 8,
    letter: /[A-Za-z]/.test(form.password),
    number: /\d/.test(form.password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(form.password),
  };

  const allRulesPassed = Object.values(passwordRules).every(Boolean);

  const handleSubmit = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.rollNo ||
      !form.department ||
      !form.year ||
      !form.section ||
      !form.phone ||
      !form.password ||
      !form.confirmPassword
    ) {
      setMessage("Please fill all fields.");
      setMessageType("error");
      return;
    }

    if (!allRulesPassed) {
      setMessage("Please satisfy all password requirements.");
      setMessageType("error");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }
    // Indian mobile number validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(form.phone)) {
      setMessage(
        "Please enter a valid 10-digit mobile number."
      );
      setMessageType("error");
      return;
    }
    try {
      const response = await api.post("/access/request", {
        fullName: form.name,
        collegeEmail: form.email,
        rollNumber: form.rollNo,
        department: form.department,
        year: form.year,
        section: form.section,
        phoneNumber: form.phone,
        password: form.password,
      });

      setMessage(response.data.message);
      setMessageType("success");

      setForm({
        name: "",
        email: "",
        rollNo: "",
        department: "",
        year: "",
        section: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to submit access request."
      );

      setMessageType("error");
    }
  };

  return (
    <div className="request-container">
      <div className="request-card">

        <h2>Request Access</h2>

        <p className="subtitle">
          Submit your details for administrator verification.
        </p>

        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Roll Number"
          value={form.rollNo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />

        <input
          type="text"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
        />

        <input
          type="text"
          name="section"
          placeholder="Section"
          value={form.section}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          maxLength={10}
          onChange={(e) => {
            // Allow only digits
            const value = e.target.value.replace(/\D/g, "");
            setForm({
              ...form,
              phone: value,
            });
            setMessage("");
          }}
        />

        {/* Password Rules */}

        <div className="password-rules">
          <h4>Create Password</h4>

          <div className={passwordRules.length ? "rule valid" : "rule"}>
            {passwordRules.length ? "✅" : "⭕"} At least 8 characters
          </div>

          <div className={passwordRules.letter ? "rule valid" : "rule"}>
            {passwordRules.letter ? "✅" : "⭕"} At least one letter
          </div>

          <div className={passwordRules.number ? "rule valid" : "rule"}>
            {passwordRules.number ? "✅" : "⭕"} At least one number
          </div>

          <div className={passwordRules.special ? "rule valid" : "rule"}>
            {passwordRules.special ? "✅" : "⭕"} At least one special character
          </div>
        </div>

        <input
          type="password"
          name="password"
          placeholder="Create Password"
          value={form.password}
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          Submit Request
        </button>

        <p className="login-link">
          Already have access?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default RequestAccess;