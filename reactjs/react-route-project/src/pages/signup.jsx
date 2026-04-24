import React from "react";

const Signup = () => {
  return (
    <div className="signup">
      <input type="text" name="name" />
      <input type="email" name="email" />
      <input type="password" name="password" />
      <button>SIGNUP</button>
    </div>
  );
};

export default Signup;
