import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Axios from 'axios';
import '../pages/Signup.css'; // Ensure this path is correct
import { Spinner } from '../components/common/Spinner';

import {
  FaGooglePlusG,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa';

export const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const errors = useMemo(() => {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!/^([^\s@]+)@([^\s@]+)\.([^\s@]+)$/.test(email)) errs.email = 'Enter a valid email';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  }, [email, password]);

  const onBlur = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const login = async (e) => {
    e.preventDefault(); // Prevent page reload
    setTouched({ email: true, password: true });
    if (Object.keys(errors).length) return;

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      const response = await Axios.post("http://localhost:4500/api/v1/login", {
        email,
        password,
      });

      if (response.data === "success") {
        setMessage({ type: 'success', text: 'Logged in successfully. Redirecting…' });
        navigate("/home");
      } else {
        setMessage({ type: 'error', text: 'Invalid credentials. Please try again.' });
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage({ type: 'error', text: 'Something went wrong. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='bodys'>
      <div className="containers">
        <div className="form-containers sign-in">
          <form onSubmit={login} noValidate>
            <h1>Login</h1>
            <div className="social-icons">
              <a href="#" className="icon"><FaGooglePlusG /></a>
              <a href="#" className="icon"><FaFacebookF /></a>
              <a href="#" className="icon"><FaGithub /></a>
              <a href="#" className="icon"><FaLinkedinIn /></a>
            </div>
            <a href="/adminelog">Login As An Admine</a>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              onBlur={() => onBlur('email')}
              aria-invalid={touched.email && !!errors.email}
              required
            />
            {touched.email && errors.email && (
              <div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.email}</div>
            )}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              onBlur={() => onBlur('password')}
              aria-invalid={touched.password && !!errors.password}
              required
            />
            {touched.password && errors.password && (
              <div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.password}</div>
            )}
            <Link to="/">Don't Have An Account Yet? Register Now</Link>
            {message.text && (
              <div style={{
                color: message.type === 'error' ? '#dc2626' : '#16a34a',
                fontSize: 13,
                margin: '8px 0'
              }}>
                {message.text}
              </div>
            )}
            <button type="submit" disabled={loading || Object.keys(errors).length > 0}
              style={loading || Object.keys(errors).length > 0 ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
              {loading ? <Spinner size="sm" /> : 'Login'}
            </button>
          </form>
        </div>

        <div className="toggle-containers">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>Welcome Back!</h1>
              <p>Enter your personal details to use all of site features</p>
              <button className="hidden" id="login">Login</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>Hello, Friend!</h1>
              <p>Login now and revisit all the cool features of the site</p>
              <button className="hidden" id="register">Login</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};