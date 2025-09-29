import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { loginAPI, registerAPI } from '../Services/allAPI';
import { MDBBtn, MDBInput } from 'mdb-react-ui-kit';

function Auth({ register }) {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleRegister = async () => {
    const { username, email, password } = userDetails;
    if (!username || !email || !password) {
      alert('Please fill the form');
      return;
    }

    try {
      const response = await registerAPI({ username, email, password });
      if (response.status === 200) {
        alert('Registration successful!');
        navigate('/login');
      } else {
        alert('Registration failed: ' + response.data.message);
      }
    } catch (err) {
      console.error('Registration error:', err);
      alert('An error occurred during registration.');
    }
  };

  const handleLogin = async () => {
    const { email, password } = userDetails;
    if (!email || !password) {
      alert('Please fill the form');
      return;
    }
  
    try {
      const response = await loginAPI({ email, password });
  
      if (response.status === 200) {
        alert('Login successful!');
  
        const token = response.data?.token; // Safely access token
        const currentUser = response.data?.currentUser; // Safely access currentUser
  
        if (token) sessionStorage.setItem('token', token);
        if (currentUser?.username) {
          sessionStorage.setItem('username', currentUser.username);
        } else {
          console.warn('Username is missing in the response');
        }
  
        navigate('/');
      } else {
        alert('Login failed: ' + (response.data?.message || 'Unknown error'));
      }
    } catch (err) {
      console.error('Login error:', err);
      alert('An error occurred during login.');
    }
  };
  

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <div style={{ border: '1px solid #ddd', boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px', borderRadius: '8px', width: '80%' }}>
        <div className="row">
          <div className="col-6" style={{ padding: '20px', marginTop: '40px' }}>
            <img src="https://pitchmark.net/client/images/img-12.png" alt="Auth" style={{ width: '100%', borderRadius: '8px' }} />
          </div>

          <div className="col-6" style={{ padding: '20px', marginTop: '50px' }}>
            <h1 style={{ textAlign: 'center' }}>Project Fair</h1>
            <h3 style={{ textAlign: 'center' }}>{register ? 'Sign Up' : 'Sign In'}</h3>
            {register && (
              <MDBInput
                onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
                label="Enter Username"
                type="text"
              />
            )}
            <br />
            <MDBInput
              onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
              label="Enter Email"
              type="text"
            />
            <br />
            <MDBInput
              onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
              label="Enter Password"
              type="password"
            />
            <br />
            {register ? (
              <div style={{ textAlign: 'center' }}>
                <MDBBtn onClick={handleRegister} style={{ width: '180px' }}>
                  Register
                </MDBBtn>
                <br />
                <p>
                  Already registered? <Link to="/login">Login Now</Link>
                </p>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <MDBBtn onClick={handleLogin} style={{ width: '180px' }}>
                  Sign In
                </MDBBtn>
                <br />
                <p>
                  New here? <Link to="/register">Register Now</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
