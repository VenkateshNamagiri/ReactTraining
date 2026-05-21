import React, { useState } from "react";

export default function ConditionalRegForm1() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation Function
  const validate = () => {
    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    // Email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    // Password
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$/.test(formData.password)
    ) {
      newErrors.password =
        "Password must contain 8+ chars, uppercase, lowercase, number";
    }

    // Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Address
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    // City
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    // State
    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    // Country
    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    // Zip Code
    if (!formData.zipCode) {
      newErrors.zipCode = "Zip Code is required";
    } else if (!/^[0-9]{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = "Invalid Zip Code";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form submitted successfully!");
      console.log(formData);
    }
  };

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        {[
          "name",
          "email",
          "phone",
          "password",
          "confirmPassword",
          "address",
          "city",
          "state",
          "country",
          "zipCode",
        ].map((field, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <input
              type={
                field.toLowerCase().includes("password")
                  ? "password"
                  : "text"
              }
              name={field}
              placeholder={field}
              value={formData[field]}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
            {errors[field] && (
              <p style={{ color: "red", margin: "5px 0" }}>
                {errors[field]}
              </p>
            )}
          </div>
        ))}

        <button type="submit" style={{ padding: "10px", width: "100%" }}>
          Submit
        </button>
      </form>
    </div>
  );
}