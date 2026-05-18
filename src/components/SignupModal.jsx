import React, { useState } from 'react';

function SignupModal() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button onClick={toggleModal}>Sign Up</button>
      {isOpen && (
        <div className="modal">
          <h2>Sign Up Form</h2>
          <button onClick={toggleModal}>Close</button>
        </div>
      )}
    </div>
  );
}

export default SignupModal;