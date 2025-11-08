import React, { useState } from "react";

const ShowHide = () => {
  const [showPassword, setShowPassword] = useState(false);
  // if checkbox is checked, showPassword is true
  const handleCheckboxChange = () => {
    setShowPassword(!showPassword);
  };
  return (
    <>
      <h3>Show/Hide Password</h3>
      <p>This is a simple show/hide password component.</p>
      <div>
        <label>
          Password:
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password..."
          />
        </label>
        <br />
        <input
          type="checkbox"
          checked={showPassword}
          onChange={handleCheckboxChange}
        />{" "}
        Show Password
      </div>
    </>
  );
};

export default ShowHide;
