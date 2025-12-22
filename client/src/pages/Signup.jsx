import React, { useMemo, useState } from 'react';
import '../pages/Signup.css'; // Make sure this path is correct */}
import {Link} from 'react-router-dom'
import Axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {  FaGooglePlusG, FaFacebookF, FaGithub,   FaLinkedinIn } from 'react-icons/fa';
import { Spinner } from '../components/common/Spinner'



export const Signup = () => {

  const[name,setname] = useState("");
  const[email,setemail] = useState("");
  const[password,setpassword] = useState("");
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const navigate = useNavigate();

  const errors = useMemo(() => {
    const errs = {};
    if (!name || name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!email) errs.email = 'Email is required';
    else if (!/^([^\s@]+)@([^\s@]+)\.([^\s@]+)$/.test(email)) errs.email = 'Enter a valid email';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  }, [name, email, password]);

  const onBlur = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const signup = async (e)=>{
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (Object.keys(errors).length) return;

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      const response = await Axios.post("http://localhost:4500/api/v1/register",{
        name,
        email,
        password
      });
      if(response.data === "success"){
        setMessage({ type: 'success', text: 'Registered successfully. Redirecting to login…' });
        navigate("/login")
      } else {
        setMessage({ type: 'error', text: 'Registration failed. Please try again.' });
      }
    } catch (error) {
      console.error('Signup error:', error);
      setMessage({ type: 'error', text: 'Something went wrong. Please try again later.' });
    } finally {
      setLoading(false);
    }
  }



  return (
    <>
    <div className='bodys'>
    <div className="containers" id="container">
      {/* Sign Up Form */}
      <div className="form-containers sign-up">
        <form noValidate>
          <h1>Create Account</h1>
          <div className="social-icons">
            <a href="#" className="icon"><FaGooglePlusG /></a>
            <a href="#" className="icon"><FaFacebookF /></a>
            <a href="#" className="icon"><FaGithub /></a>
            <a href="#" className="icon"><FaLinkedinIn /></a>
          </div>
          <span>or use your email for registration</span>
          <input type="text" placeholder="Name" value={name}
            onChange={(e)=>{setname(e.target.value)}} onBlur={()=>onBlur('name')} aria-invalid={touched.name && !!errors.name} />
          {touched.name && errors.name && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.name}</div>)}
          <input type="email" placeholder="Email" value={email}
            onChange={(e)=>{setemail(e.target.value)}} onBlur={()=>onBlur('email')} aria-invalid={touched.email && !!errors.email} />
          {touched.email && errors.email && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.email}</div>)}
          <input type="password" placeholder="Password" value={password}
            onChange={(e)=>{setpassword(e.target.value)}} onBlur={()=>onBlur('password')} aria-invalid={touched.password && !!errors.password} />
          {touched.password && errors.password && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.password}</div>)}
          {message.text && (
            <div style={{ color: message.type === 'error' ? '#dc2626' : '#16a34a', fontSize: 13, margin: '8px 0' }}>{message.text}</div>
          )}
          <button onClick={signup} type='submit' disabled={loading || Object.keys(errors).length > 0}
            style={loading || Object.keys(errors).length > 0 ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
            {loading ? <Spinner size="sm" /> : 'Sign Up'}
          </button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="form-containers sign-in">
        <form noValidate>
          <h1>Sign In</h1>
          <div className="social-icons">
            <a href="#" className="icon"><FaGooglePlusG /></a>
            <a href="#" className="icon"><FaFacebookF /></a>
            <a href="#" className="icon"><FaGithub /></a>
            <a href="#" className="icon"><FaLinkedinIn /></a>
          </div>
          <span>or use your email password</span>
          <input type="text" placeholder="Name" value={name}
            onChange={(e)=>{setname(e.target.value)}} onBlur={()=>onBlur('name')} aria-invalid={touched.name && !!errors.name} />
          {touched.name && errors.name && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.name}</div>)}
          <input type="email" placeholder="Email" value={email}
            onChange={(e)=>{setemail(e.target.value)}} onBlur={()=>onBlur('email')} aria-invalid={touched.email && !!errors.email} />
          {touched.email && errors.email && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.email}</div>)}
          <input type="password" placeholder="Password" value={password}
            onChange={(e)=>{setpassword(e.target.value)}} onBlur={()=>onBlur('password')} aria-invalid={touched.password && !!errors.password} />
          {touched.password && errors.password && (<div style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.password}</div>)}
          <Link to={"/login"} className='links'>Already Have An Account Login Now</Link>
           <Link to={"/home"} className='links'>Let's Have A Demo</Link>
          <button  onClick={signup} type='submit' disabled={loading || Object.keys(errors).length > 0}
            style={loading || Object.keys(errors).length > 0 ? { opacity: 0.7, cursor: 'not-allowed' } : {}}>
            {loading ? <Spinner size="sm" /> : 'Sign In'}
          </button>
        </form>
      </div>

      {/* Toggle Panels */}
      <div className="toggle-containers">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1>Welcome Back!</h1>
            <p>Enter your personal details to use all of site features</p>
            <button className="hidden" id="login">Sign In</button>
          </div>
          <div className="toggle-panel toggle-right">
            <h1>Hello, Friend!</h1>
            <p>Register with your personal details to use all of site features</p>
            <button className="hidden" id="register">Sign Up</button>
          </div>
        </div>
      </div>
    </div>
    </div>
    </>
  );
};

