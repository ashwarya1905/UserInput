import { useState } from 'react';
import './UserInput.css';

export default function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="container">
      <div className="form-wrapper">
        <h2 className="form-title">User Information</h2>
        
        <div className="form">
          <div className="form-group">
            <label htmlFor="name" className="label">Name</label>
            <input
              type="text"
              id="name"
              className="input"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="label">Email</label>
            <input
              type="email"
              id="email"
              className="input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {(name || email) && (
          <div className="display-section">
            <h3 className="display-title">Entered Values:</h3>
            <div className="display-content">
              <p className="display-item">
                <span className="display-label">Name:</span>
                <span className="display-value">{name || 'Not provided'}</span>
              </p>
              <p className="display-item">
                <span className="display-label">Email:</span>
                <span className="display-value">{email || 'Not provided'}</span>
              </p>
            </div>
          </div>
        )}
      </div>

     
    </div>
  );
}