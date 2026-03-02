// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   return (
//     <div className="auth-page">
//       <style>{`
//         .auth-container {
//           min-height: 80vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #f4f7fe;
//           padding: 40px 20px;
//         }

//         .auth-card {
//           background: white;
//           width: 100%;
//           max-width: 450px;
//           padding: 40px;
//           border-radius: 20px;
//           box-shadow: 0 15px 35px rgba(0,0,0,0.1);
//           text-align: center;
//         }

//         .auth-toggle {
//           display: flex;
//           background: #f1f3f4;
//           border-radius: 50px;
//           margin-bottom: 30px;
//           padding: 5px;
//         }

//         .toggle-btn {
//           flex: 1;
//           padding: 10px;
//           border: none;
//           background: none;
//           border-radius: 50px;
//           cursor: pointer;
//           font-weight: 600;
//           color: #5f6368;
//           transition: 0.3s;
//         }

//         .toggle-btn.active {
//           background: white;
//           color: #1a73e8;
//           box-shadow: 0 2px 10px rgba(0,0,0,0.1);
//         }

//         .input-group {
//           margin-bottom: 20px;
//           text-align: left;
//         }

//         .input-group label {
//           display: block;
//           font-size: 14px;
//           font-weight: 600;
//           color: #202124;
//           margin-bottom: 8px;
//         }

//         .input-group input {
//           width: 100%;
//           padding: 12px 15px;
//           border: 1px solid #dadce0;
//           border-radius: 8px;
//           box-sizing: border-box;
//           outline: none;
//         }

//         .input-group input:focus {
//           border-color: #1a73e8;
//         }

//         .auth-submit {
//           width: 100%;
//           padding: 14px;
//           background: #1a73e8;
//           color: white;
//           border: none;
//           border-radius: 8px;
//           font-size: 16px;
//           font-weight: bold;
//           cursor: pointer;
//           margin-top: 10px;
//         }

//         .auth-submit:hover {
//           background: #1557b0;
//         }

//         .switch-text {
//           margin-top: 20px;
//           font-size: 14px;
//           color: #5f6368;
//         }

//         .switch-link {
//           color: #1a73e8;
//           cursor: pointer;
//           font-weight: bold;
//         }
//       `}</style>

//       <Navbar />

//       <div className="auth-container">
//         <div className="auth-card">
//           <div className="auth-toggle">
//             <button 
//               className={`toggle-btn ${isLogin ? 'active' : ''}`} 
//               onClick={() => setIsLogin(true)}
//             >
//               Login
//             </button>
//             <button 
//               className={`toggle-btn ${!isLogin ? 'active' : ''}`} 
//               onClick={() => setIsLogin(false)}
//             >
//               Sign Up
//             </button>
//           </div>

//           <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
//           <p style={{color: '#70757a', marginBottom: '30px'}}>
//             {isLogin ? 'Enter your details to access your bookings' : 'Join us to get the best flight deals'}
//           </p>

//           <form onSubmit={(e) => e.preventDefault()}>
//             {!isLogin && (
//               <div className="input-group">
//                 <label>Full Name</label>
//                 <input type="text" placeholder="Enter your name" />
//               </div>
//             )}
            
//             <div className="input-group">
//               <label>Email Address</label>
//               <input type="email" placeholder="email@example.com" />
//             </div>

//             <div className="input-group">
//               <label>Password</label>
//               <input type="password" placeholder="••••••••" />
//             </div>

//             <button 
//               className="auth-submit"
//               onClick={() => window.location.href = '/'}
//             >
//               {isLogin ? 'Sign In' : 'Register'}
//             </button>
//           </form>

//           <p className="switch-text">
//             {isLogin ? "Don't have an account? " : "Already have an account? "}
//             <span className="switch-link" onClick={() => setIsLogin(!isLogin)}>
//               {isLogin ? 'Create one' : 'Login here'}
//             </span>
//           </p>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;




// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   return (
//     <div className="auth-page">
//       <style>{`
//         .auth-container {
//   min-height: calc(100vh - 140px);
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   /* Realistic airline background */
//   background:
//     linear-gradient(
//       rgba(15, 32, 39, 0.65),
//       rgba(32, 58, 67, 0.65)
//     ),
//    url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
  
//   background-size: cover;
//   background-position: center;
//   background-repeat: no-repeat;
// }



//         /* LEFT AIRLINE PANEL */
//         .auth-left {
//           flex: 1;
//           padding: 70px;
//           color: #fff;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//         }

//         .auth-left h1 {
//           font-size: 42px;
//           font-weight: 900;
//           margin-bottom: 15px;
//         }

//         .auth-left p {
//           font-size: 17px;
//           line-height: 1.7;
//           max-width: 450px;
//           opacity: 0.95;
//         }

//         .auth-features {
//           margin-top: 40px;
//         }

//         .auth-features div {
//           margin-bottom: 15px;
//           font-size: 16px;
//         }

//         /* RIGHT AUTH CARD */
//         .auth-right {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//        .auth-card {
//   width: 100%;
//   max-width: 380px;          /* smaller width */
//   background: rgba(255,255,255,0.97);
//   padding: 2px 20px;        /* smaller padding */
//   border-radius: 18px;
//   box-shadow: 0 22px 45px rgba(0,0,0,0.25);
//   animation: slideIn 0.7s ease;
// }

//         @keyframes slideIn {
//           from { opacity: 0; transform: translateX(40px); }
//           to { opacity: 1; transform: translateX(0); }
//         }

//         .auth-toggle {
//           display: flex;
//           background: #e9edf5;
//           border-radius: 50px;
//           padding: 6px;
//           margin-bottom: 35px;
//         }

//         .toggle-btn {
//           flex: 1;
//           padding: 12px;
//           border: none;
//           background: transparent;
//           border-radius: 50px;
//           font-weight: 700;
//           cursor: pointer;
//         }

//         .toggle-btn.active {
//           background: linear-gradient(135deg,#1a73e8,#0f4ec7);
//           color: #fff;
//         }

//         h2 {
//           font-size: 30px;
//           font-weight: 800;
//           margin-bottom: 8px;
//         }

//         .subtitle {
//           color: #6b7280;
//           margin-bottom: 30px;
//         }

//         .input-group {
//           margin-bottom: 18px;
//         }

//         .input-group label {
//           font-size: 14px;
//           font-weight: 600;
//           display: block;
//           margin-bottom: 6px;
//         }

//         .input-group input, .input-group select {
//           width: 92%;
//           padding: 14px;
//           border-radius: 10px;
//           border: 1px solid #d1d5db;
//           font-size: 15px;
//         }

//         .input-row {
//           display: flex;
//           gap: 12px;
//         }

//         .auth-options {
//           display: flex;
//           justify-content: space-between;
//           font-size: 14px;
//           margin: 10px 0 20px;
//         }

//         .auth-options span {
//           color: #1a73e8;
//           cursor: pointer;
//           font-weight: 600;
//         }

//         .auth-submit {
//           width: 100%;
//           padding: 16px;
//           font-size: 17px;
//           font-weight: 800;
//           color: #fff;
//           border: none;
//           border-radius: 12px;
//           background: linear-gradient(135deg,#1a73e8,#0f4ec7);
//           cursor: pointer;
//         }

//         .trust-text {
//           text-align: center;
//           font-size: 13px;
//           color: #6b7280;
//           margin-top: 20px;
//         }

//         @media(max-width:900px) {
//           .auth-left { display: none; }
//           .auth-container { justify-content: center; }
//         }
//       `}</style>

//       <Navbar />

//       <div className="auth-container">
//         <div className="auth-left">
//           <h1>FlyBeyond ✈️</h1>
//           <p>
//             Book flights seamlessly, manage your trips, access exclusive airline
//             offers and enjoy a world-class booking experience.
//           </p>

//           <div className="auth-features">
//             <div>✔ Secure Payments & Bookings</div>
//             <div>✔ Real-time Flight Tracking</div>
//             <div>✔ Priority Customer Support</div>
//             <div>✔ Exclusive Member Deals</div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-card">
//             <div className="auth-toggle">
//               <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
//               <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
//             </div>

//             <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
//             <p className="subtitle">
//               {isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}
//             </p>

//             <form onSubmit={(e) => e.preventDefault()}>
//               {!isLogin && (
//                 <>
//                   <div className="input-group">
//                     <label>Full Name</label>
//                     <input type="text" placeholder="John Doe" />
//                   </div>

//                   <div className="input-row">
//                     <div className="input-group">
//                       <label>Mobile</label>
//                       <input type="text" placeholder="+91 XXXXXXXX" />
//                     </div>
//                     <div className="input-group">
//                       <label>Country</label>
//                       <select>
//                         <option>India</option>
//                         <option>USA</option>
//                         <option>UK</option>
//                       </select>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" placeholder="email@example.com" />
//               </div>

//               <div className="input-group">
//                 <label>Password</label>
//                 <input type="password" placeholder="••••••••" />
//               </div>

//               {!isLogin && (
//                 <div className="input-group">
//                   <label>Confirm Password</label>
//                   <input type="password" placeholder="••••••••" />
//                 </div>
//               )}

//               {isLogin && (
//                 <div className="auth-options">
//                   <label><input type="checkbox" /> Remember me</label>
//                   <span>Forgot password?</span>
//                 </div>
//               )}

//               <button className="auth-submit" onClick={() => window.location.href = '/'}>
//                 {isLogin ? 'Login Securely' : 'Create Account'}
//               </button>
//             </form>

//             <div className="trust-text">
//               🔒 Your data is protected with enterprise-grade security
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;










// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   // Form state
//   const [fullName, setFullName] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [country, setCountry] = useState('India');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [message, setMessage] = useState('');

//   const backendUrl = "http://localhost:8080"; // update as per your backend

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setMessage('');

//   try {
//     if (isLogin) {
//       // LOGIN
//       const response = await fetch(`${backendUrl}/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await response.text(); // backend returns plain token string

//       if (!response.ok) throw new Error(data || 'Login failed');

//       // Save token and login state
//       localStorage.setItem('token', data);
//       localStorage.setItem('isLoggedIn', 'true');

//       setMessage('Login successful!');


//     } else {
//       // SIGNUP
//       if (password !== confirmPassword) {
//         setMessage('Passwords do not match!');
//         return;
//       }

//       const response = await fetch(`${backendUrl}/register`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ fullName, mobile, country, email, password })
//       });

//       const data = await response.text();

//       if (!response.ok) throw new Error(data || 'Signup failed');

//       setMessage('Account created! Please login.');
//       setIsLogin(true);
//     }
//   } catch (err) {
//     setMessage(err.message);
//   }
// };


//   return (
//     <div className="auth-page">
//       <Navbar />
//        <style>{`
//         .auth-container {
//   min-height: calc(100vh - 140px);
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   /* Realistic airline background */
//   background:
//     linear-gradient(
//       rgba(15, 32, 39, 0.65),
//       rgba(32, 58, 67, 0.65)
//     ),
//    url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
  
//   background-size: cover;
//   background-position: center;
//   background-repeat: no-repeat;
// }



//         /* LEFT AIRLINE PANEL */
//         .auth-left {
//           flex: 1;
//           padding: 70px;
//           color: #fff;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//         }

//         .auth-left h1 {
//           font-size: 42px;
//           font-weight: 900;
//           margin-bottom: 15px;
//         }

//         .auth-left p {
//           font-size: 17px;
//           line-height: 1.7;
//           max-width: 450px;
//           opacity: 0.95;
//         }

//         .auth-features {
//           margin-top: 40px;
//         }

//         .auth-features div {
//           margin-bottom: 15px;
//           font-size: 16px;
//         }

//         /* RIGHT AUTH CARD */
//         .auth-right {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//        .auth-card {
//   width: 100%;
//   max-width: 380px;          /* smaller width */
//   background: rgba(255,255,255,0.97);
//   padding: 2px 20px;        /* smaller padding */
//   border-radius: 18px;
//   box-shadow: 0 22px 45px rgba(0,0,0,0.25);
//   animation: slideIn 0.7s ease;
// }

//         @keyframes slideIn {
//           from { opacity: 0; transform: translateX(40px); }
//           to { opacity: 1; transform: translateX(0); }
//         }

//         .auth-toggle {
//           display: flex;
//           background: #e9edf5;
//           border-radius: 50px;
//           padding: 6px;
//           margin-bottom: 35px;
//         }

//         .toggle-btn {
//           flex: 1;
//           padding: 12px;
//           border: none;
//           background: transparent;
//           border-radius: 50px;
//           font-weight: 700;
//           cursor: pointer;
//         }

//         .toggle-btn.active {
//           background: linear-gradient(135deg,#1a73e8,#0f4ec7);
//           color: #fff;
//         }

//         h2 {
//           font-size: 30px;
//           font-weight: 800;
//           margin-bottom: 8px;
//         }

//         .subtitle {
//           color: #6b7280;
//           margin-bottom: 30px;
//         }

//         .input-group {
//           margin-bottom: 18px;
//         }

//         .input-group label {
//           font-size: 14px;
//           font-weight: 600;
//           display: block;
//           margin-bottom: 6px;
//         }

//         .input-group input, .input-group select {
//           width: 92%;
//           padding: 14px;
//           border-radius: 10px;
//           border: 1px solid #d1d5db;
//           font-size: 15px;
//         }

//         .input-row {
//           display: flex;
//           gap: 12px;
//         }

//         .auth-options {
//           display: flex;
//           justify-content: space-between;
//           font-size: 14px;
//           margin: 10px 0 20px;
//         }

//         .auth-options span {
//           color: #1a73e8;
//           cursor: pointer;
//           font-weight: 600;
//         }

//         .auth-submit {
//           width: 100%;
//           padding: 16px;
//           font-size: 17px;
//           font-weight: 800;
//           color: #fff;
//           border: none;
//           border-radius: 12px;
//           background: linear-gradient(135deg,#1a73e8,#0f4ec7);
//           cursor: pointer;
//         }

//         .trust-text {
//           text-align: center;
//           font-size: 13px;
//           color: #6b7280;
//           margin-top: 20px;
//         }

//         @media(max-width:900px) {
//           .auth-left { display: none; }
//           .auth-container { justify-content: center; }
//         }
//       `}</style>

//       <div className="auth-container">
//         <div className="auth-left">
//           <h1>FlyBeyond ✈️</h1>
//           <p>Book flights seamlessly, manage your trips, access exclusive offers.</p>
//           <div className="auth-features">
//             <div>✔ Secure Payments & Bookings</div>
//             <div>✔ Real-time Flight Tracking</div>
//             <div>✔ Priority Customer Support</div>
//             <div>✔ Exclusive Member Deals</div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-card">
//             <div className="auth-toggle">
//               <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
//               <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
//             </div>

//             <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
//             <p className="subtitle">{isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}</p>

//             <form onSubmit={handleSubmit}>
//               {!isLogin && (
//                 <>
//                   <div className="input-group">
//                     <label>Full Name</label>
//                     <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" />
//                   </div>
//                   <div className="input-row">
//                     <div className="input-group">
//                       <label>Mobile</label>
//                       <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 XXXXXXXX" />
//                     </div>
//                     <div className="input-group">
//                       <label>Country</label>
//                       <select value={country} onChange={(e) => setCountry(e.target.value)}>
//                         <option>India</option>
//                         <option>USA</option>
//                         <option>UK</option>
//                       </select>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
//               </div>

//               <div className="input-group">
//                 <label>Password</label>
//                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
//               </div>

//               {!isLogin && (
//                 <div className="input-group">
//                   <label>Confirm Password</label>
//                   <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
//                 </div>
//               )}

//               {isLogin && (
//                 <div className="auth-options">
//                   <label><input type="checkbox" /> Remember me</label>
//                   <span>Forgot password?</span>
//                 </div>
//               )}

//               <button className="auth-submit" type="submit">
//                 {isLogin ? 'Login Securely' : 'Create Account'}
//               </button>
//             </form>

//             {message && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{message}</p>}

//             <div className="trust-text">
//               🔒 Your data is protected with enterprise-grade security
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;

















// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   // Form state
//   const [fullName, setFullName] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [country, setCountry] = useState('India');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [message, setMessage] = useState('');

//   const backendUrl = "http://localhost:8080"; // update as per your backend

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     try {
//       if (isLogin) {
//         // LOGIN
//         const response = await fetch(`${backendUrl}/login`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ email, password })
//         });

//         const data = await response.text(); // backend returns plain token string

//         if (!response.ok) throw new Error(data || 'Login failed');

//         // Save token and login state
//         localStorage.setItem('token', data);
//         localStorage.setItem('isLoggedIn', 'true');

//         setMessage('Login successful!');

//         // Optional: redirect or refresh page to reflect login in Navbar
//         window.location.reload();

//       } else {
//         // SIGNUP
//         if (password !== confirmPassword) {
//           setMessage('Passwords do not match!');
//           return;
//         }

//         const response = await fetch(`${backendUrl}/register`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ fullName, mobile, country, email, password })
//         });

//         const data = await response.text();

//         if (!response.ok) throw new Error(data || 'Signup failed');

//         setMessage('Account created! Please login.');
//         setIsLogin(true);
//       }
//     } catch (err) {
//       setMessage(err.message);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <Navbar /> {/* Navbar now reacts to localStorage.isLoggedIn */}
      
//       <style>{`
//         .auth-container {
//           min-height: calc(100vh - 140px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background:
//             linear-gradient(
//               rgba(15, 32, 39, 0.65),
//               rgba(32, 58, 67, 0.65)
//             ),
//             url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
//           background-size: cover;
//           background-position: center;
//           background-repeat: no-repeat;
//         }
//         .auth-left { flex: 1; padding: 70px; color: #fff; display: flex; flex-direction: column; justify-content: center; }
//         .auth-left h1 { font-size: 42px; font-weight: 900; margin-bottom: 15px; }
//         .auth-left p { font-size: 17px; line-height: 1.7; max-width: 450px; opacity: 0.95; }
//         .auth-features { margin-top: 40px; }
//         .auth-features div { margin-bottom: 15px; font-size: 16px; }
//         .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; }
//         .auth-card {
//           width: 100%;
//           max-width: 380px;
//           background: rgba(255,255,255,0.97);
//           padding: 2px 20px;
//           border-radius: 18px;
//           box-shadow: 0 22px 45px rgba(0,0,0,0.25);
//           animation: slideIn 0.7s ease;
//         }
//         @keyframes slideIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
//         .auth-toggle { display: flex; background: #e9edf5; border-radius: 50px; padding: 6px; margin-bottom: 35px; }
//         .toggle-btn { flex: 1; padding: 12px; border: none; background: transparent; border-radius: 50px; font-weight: 700; cursor: pointer; }
//         .toggle-btn.active { background: linear-gradient(135deg,#1a73e8,#0f4ec7); color: #fff; }
//         h2 { font-size: 30px; font-weight: 800; margin-bottom: 8px; }
//         .subtitle { color: #6b7280; margin-bottom: 30px; }
//         .input-group { margin-bottom: 18px; }
//         .input-group label { font-size: 14px; font-weight: 600; display: block; margin-bottom: 6px; }
//         .input-group input, .input-group select { width: 92%; padding: 14px; border-radius: 10px; border: 1px solid #d1d5db; font-size: 15px; }
//         .input-row { display: flex; gap: 12px; }
//         .auth-options { display: flex; justify-content: space-between; font-size: 14px; margin: 10px 0 20px; }
//         .auth-options span { color: #1a73e8; cursor: pointer; font-weight: 600; }
//         .auth-submit { width: 100%; padding: 16px; font-size: 17px; font-weight: 800; color: #fff; border: none; border-radius: 12px; background: linear-gradient(135deg,#1a73e8,#0f4ec7); cursor: pointer; }
//         .trust-text { text-align: center; font-size: 13px; color: #6b7280; margin-top: 20px; }
//         @media(max-width:900px) { .auth-left { display: none; } .auth-container { justify-content: center; } }
//       `}</style>

//       <div className="auth-container">
//         <div className="auth-left">
//           <h1>FlyBeyond ✈️</h1>
//           <p>Book flights seamlessly, manage your trips, access exclusive offers.</p>
//           <div className="auth-features">
//             <div>✔ Secure Payments & Bookings</div>
//             <div>✔ Real-time Flight Tracking</div>
//             <div>✔ Priority Customer Support</div>
//             <div>✔ Exclusive Member Deals</div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-card">
//             <div className="auth-toggle">
//               <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
//               <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
//             </div>

//             <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
//             <p className="subtitle">{isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}</p>

//             <form onSubmit={handleSubmit}>
//               {!isLogin && (
//                 <>
//                   <div className="input-group">
//                     <label>Full Name</label>
//                     <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" />
//                   </div>
//                   <div className="input-row">
//                     <div className="input-group">
//                       <label>Mobile</label>
//                       <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 XXXXXXXX" />
//                     </div>
//                     <div className="input-group">
//                       <label>Country</label>
//                       <select value={country} onChange={(e) => setCountry(e.target.value)}>
//                         <option>India</option>
//                         <option>USA</option>
//                         <option>UK</option>
//                       </select>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
//               </div>

//               <div className="input-group">
//                 <label>Password</label>
//                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
//               </div>

//               {!isLogin && (
//                 <div className="input-group">
//                   <label>Confirm Password</label>
//                   <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
//                 </div>
//               )}

//               {isLogin && (
//                 <div className="auth-options">
//                   <label><input type="checkbox" /> Remember me</label>
//                   <span>Forgot password?</span>
//                 </div>
//               )}

//               <button className="auth-submit" type="submit">
//                 {isLogin ? 'Login Securely' : 'Create Account'}
//               </button>
//             </form>

//             {message && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{message}</p>}

//             <div className="trust-text">
//               🔒 Your data is protected with enterprise-grade security
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;









// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const navigate = useNavigate(); // <-- useNavigate hook
//   const [isLogin, setIsLogin] = useState(true);

//   // Form state
//   const [fullName, setFullName] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [country, setCountry] = useState('India');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [message, setMessage] = useState('');

//   const backendUrl = "http://localhost:8080"; // update as per your backend

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     try {
//       if (isLogin) {
//         // LOGIN
//         const response = await fetch("http://localhost:8080/auth/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ email, password }),
// });

// const data = await response.json();

// localStorage.setItem("token", data.token);
// localStorage.setItem("isLoggedIn", "true");
// localStorage.setItem("userName", data.email);

//         if (!response.ok) throw new Error(data || 'Login failed');

//         // Save token and login state
//        localStorage.setItem('token', data.token || data);

// // decode payload
// const payload = JSON.parse(atob((data.token || data).split('.')[1]));
// localStorage.setItem('userName', payload.name);



//         localStorage.setItem('isLoggedIn', 'true');

//         setMessage('Login successful!');

//         // Redirect to home page instead of reloading
//         navigate('/');

//       } else {
//         // SIGNUP
//         if (password !== confirmPassword) {
//           setMessage('Passwords do not match! ');
//           return;
//         }

//         const response = await fetch(`${backendUrl}/auth/register`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ fullName, mobile, country, email, password })
//         });

//         const data = await response.text();

//         if (!response.ok) throw new Error(data || 'Signup failed');

//         setMessage('Account created! Please login.');
//         setIsLogin(true);
//       }
//     }
//      catch (err) {
//       setMessage(err.message);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <Navbar /> {/* Navbar now reacts to localStorage.isLoggedIn */}
      
//       <style>{`
//         .auth-container {
//           min-height: calc(100vh - 140px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background:
//             linear-gradient(
//               rgba(15, 32, 39, 0.65),
//               rgba(32, 58, 67, 0.65)
//             ),
//             url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
//           background-size: cover;
//           background-position: center;
//           background-repeat: no-repeat;
//         }
//         .auth-left { flex: 1; padding: 70px; color: #fff; display: flex; flex-direction: column; justify-content: center; }
//         .auth-left h1 { font-size: 42px; font-weight: 900; margin-bottom: 15px; }
//         .auth-left p { font-size: 17px; line-height: 1.7; max-width: 450px; opacity: 0.95; }
//         .auth-features { margin-top: 40px; }
//         .auth-features div { margin-bottom: 15px; font-size: 16px; }
//         .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; }
//         .auth-card {
//           width: 100%;
//           max-width: 380px;
//           background: rgba(255,255,255,0.97);
//           padding: 2px 20px;
//           border-radius: 18px;
//           box-shadow: 0 22px 45px rgba(0,0,0,0.25);
//           animation: slideIn 0.7s ease;
//         }
//         @keyframes slideIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
//         .auth-toggle { display: flex; background: #e9edf5; border-radius: 50px; padding: 6px; margin-bottom: 35px; }
//         .toggle-btn { flex: 1; padding: 12px; border: none; background: transparent; border-radius: 50px; font-weight: 700; cursor: pointer; }
//         .toggle-btn.active { background: linear-gradient(135deg,#1a73e8,#0f4ec7); color: #fff; }
//         h2 { font-size: 30px; font-weight: 800; margin-bottom: 8px; }
//         .subtitle { color: #6b7280; margin-bottom: 30px; }
//         .input-group { margin-bottom: 18px; }
//         .input-group label { font-size: 14px; font-weight: 600; display: block; margin-bottom: 6px; }
//         .input-group input, .input-group select { width: 92%; padding: 14px; border-radius: 10px; border: 1px solid #d1d5db; font-size: 15px; }
//         .input-row { display: flex; gap: 12px; }
//         .auth-options { display: flex; justify-content: space-between; font-size: 14px; margin: 10px 0 20px; }
//         .auth-options span { color: #1a73e8; cursor: pointer; font-weight: 600; }
//         .auth-submit { width: 100%; padding: 16px; font-size: 17px; font-weight: 800; color: #fff; border: none; border-radius: 12px; background: linear-gradient(135deg,#1a73e8,#0f4ec7); cursor: pointer; }
//         .trust-text { text-align: center; font-size: 13px; color: #6b7280; margin-top: 20px; }
//         @media(max-width:900px) { .auth-left { display: none; } .auth-container { justify-content: center; } }
//       `}</style>

//       <div className="auth-container">
//         <div className="auth-left">
//           <h1>FlyBeyond ✈️</h1>
//           <p>Book flights seamlessly, manage your trips, access exclusive offers.</p>
//           <div className="auth-features">
//             <div>✔ Secure Payments & Bookings</div>
//             <div>✔ Real-time Flight Tracking</div>
//             <div>✔ Priority Customer Support</div>
//             <div>✔ Exclusive Member Deals</div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-card">
//             <div className="auth-toggle">
//               <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
//               <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
//             </div>

//             <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
//             <p className="subtitle">{isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}</p>

//             <form onSubmit={handleSubmit}>
//               {!isLogin && (
//                 <>
//                   <div className="input-group">
//                     <label>Full Name</label>
//                     <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" />
//                   </div>
//                   <div className="input-row">
//                     <div className="input-group">
//                       <label>Mobile</label>
//                       <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 XXXXXXXX" />
//                     </div>
//                     <div className="input-group">
//                       <label>Country</label>
//                       <select value={country} onChange={(e) => setCountry(e.target.value)}>
//                         <option>India</option>
//                         <option>USA</option>
//                         <option>UK</option>
//                       </select>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
//               </div>

//               <div className="input-group">
//                 <label>Password</label>
//                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
//               </div>

//               {!isLogin && (
//                 <div className="input-group">
//                   <label>Confirm Password</label>
//                   <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
//                 </div>
//               )}

//               {isLogin && (
//                 <div className="auth-options">
//                   <label><input type="checkbox" /> Remember me</label>
//                   <span>Forgot password?</span>
//                 </div>
//               )}

//               <button className="auth-submit" type="submit">
//                 {isLogin ? 'Login Securely' : 'Create Account'}
//               </button>
//             </form>

//             {message && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{message}</p>}

//             <div className="trust-text">
//               🔒 Your data is protected with enterprise-grade security
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;










// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Auth = () => {
//   const navigate = useNavigate();
//   const [isLogin, setIsLogin] = useState(true);

//   // Form state
//   const [fullName, setFullName] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [country, setCountry] = useState('India');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const [message, setMessage] = useState('');

//   const backendUrl = "http://localhost:8080";

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     try {
//       if (isLogin) {

//         // ✅ LOGIN FIXED
//         const response = await fetch(`${backendUrl}/auth/login`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ email, password }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || "Invalid email or password");
//         }

//         // ✅ Save token & user info
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("isLoggedIn", "true");
//         localStorage.setItem("userName", data.email);

//         setMessage("Login successful!");
//         navigate("/");

//       } else {

//         // ✅ SIGNUP (unchanged except JSON handling)
//         if (password !== confirmPassword) {
//           setMessage('Passwords do not match!');
//           return;
//         }

//         const response = await fetch(`${backendUrl}/auth/register`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ fullName, mobile, country, email, password })
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || 'Signup failed');
//         }

//         setMessage('Account created! Please login.');
//         setIsLogin(true);
//       }

//     } catch (err) {
//       setMessage(err.message);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <Navbar /> {/* Navbar now reacts to localStorage.isLoggedIn */}
      
//       <style>{`
//         .auth-container {
//           min-height: calc(100vh - 140px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background:
//             linear-gradient(
//               rgba(15, 32, 39, 0.65),
//               rgba(32, 58, 67, 0.65)
//             ),
//             url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
//           background-size: cover;
//           background-position: center;
//           background-repeat: no-repeat;
//         }
//         .auth-left { flex: 1; padding: 70px; color: #fff; display: flex; flex-direction: column; justify-content: center; }
//         .auth-left h1 { font-size: 42px; font-weight: 900; margin-bottom: 15px; }
//         .auth-left p { font-size: 17px; line-height: 1.7; max-width: 450px; opacity: 0.95; }
//         .auth-features { margin-top: 40px; }
//         .auth-features div { margin-bottom: 15px; font-size: 16px; }
//         .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; }
//         .auth-card {
//           width: 100%;
//           max-width: 380px;
//           background: rgba(255,255,255,0.97);
//           padding: 2px 20px;
//           border-radius: 18px;
//           box-shadow: 0 22px 45px rgba(0,0,0,0.25);
//           animation: slideIn 0.7s ease;
//         }
//         @keyframes slideIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
//         .auth-toggle { display: flex; background: #e9edf5; border-radius: 50px; padding: 6px; margin-bottom: 35px; }
//         .toggle-btn { flex: 1; padding: 12px; border: none; background: transparent; border-radius: 50px; font-weight: 700; cursor: pointer; }
//         .toggle-btn.active { background: linear-gradient(135deg,#1a73e8,#0f4ec7); color: #fff; }
//         h2 { font-size: 30px; font-weight: 800; margin-bottom: 8px; }
//         .subtitle { color: #6b7280; margin-bottom: 30px; }
//         .input-group { margin-bottom: 18px; }
//         .input-group label { font-size: 14px; font-weight: 600; display: block; margin-bottom: 6px; }
//         .input-group input, .input-group select { width: 92%; padding: 14px; border-radius: 10px; border: 1px solid #d1d5db; font-size: 15px; }
//         .input-row { display: flex; gap: 12px; }
//         .auth-options { display: flex; justify-content: space-between; font-size: 14px; margin: 10px 0 20px; }
//         .auth-options span { color: #1a73e8; cursor: pointer; font-weight: 600; }
//         .auth-submit { width: 100%; padding: 16px; font-size: 17px; font-weight: 800; color: #fff; border: none; border-radius: 12px; background: linear-gradient(135deg,#1a73e8,#0f4ec7); cursor: pointer; }
//         .trust-text { text-align: center; font-size: 13px; color: #6b7280; margin-top: 20px; }
//         @media(max-width:900px) { .auth-left { display: none; } .auth-container { justify-content: center; } }
//       `}</style>

//       <div className="auth-container">
//         <div className="auth-left">
//           <h1>FlyBeyond ✈️</h1>
//           <p>Book flights seamlessly, manage your trips, access exclusive offers.</p>
//           <div className="auth-features">
//             <div>✔ Secure Payments & Bookings</div>
//             <div>✔ Real-time Flight Tracking</div>
//             <div>✔ Priority Customer Support</div>
//             <div>✔ Exclusive Member Deals</div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-card">
//             <div className="auth-toggle">
//               <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
//               <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
//             </div>

//             <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
//             <p className="subtitle">{isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}</p>

//             <form onSubmit={handleSubmit}>
//               {!isLogin && (
//                 <>
//                   <div className="input-group">
//                     <label>Full Name</label>
//                     <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" />
//                   </div>
//                   <div className="input-row">
//                     <div className="input-group">
//                       <label>Mobile</label>
//                       <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 XXXXXXXX" />
//                     </div>
//                     <div className="input-group">
//                       <label>Country</label>
//                       <select value={country} onChange={(e) => setCountry(e.target.value)}>
//                         <option>India</option>
//                         <option>USA</option>
//                         <option>UK</option>
//                       </select>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
//               </div>

//               <div className="input-group">
//                 <label>Password</label>
//                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
//               </div>

//               {!isLogin && (
//                 <div className="input-group">
//                   <label>Confirm Password</label>
//                   <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
//                 </div>
//               )}

//               {isLogin && (
//                 <div className="auth-options">
//                   <label><input type="checkbox" /> Remember me</label>
//                   <span>Forgot password?</span>
//                 </div>
//               )}

//               <button className="auth-submit" type="submit">
//                 {isLogin ? 'Login Securely' : 'Create Account'}
//               </button>
//             </form>

//             {message && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{message}</p>}

//             <div className="trust-text">
//               🔒 Your data is protected with enterprise-grade security
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;














import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  // Form state
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('India');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const backendUrl = "http://localhost:8080";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (isLogin) {

        const response = await fetch(`${backendUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Login failed");

        // Save login info
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("email", data.email);
        localStorage.setItem("isLoggedIn", "true");

        // Role based redirect
       if (data.role === "ROLE_ADMIN") navigate("/admin");
else navigate("/");

      } else {

        if (password !== confirmPassword) {
          setMessage('Passwords do not match!');
          return;
        }

        const response = await fetch(`${backendUrl}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName, mobile, country, email, password })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Signup failed");

        setMessage('Account created! Please login.');
        setIsLogin(true);
      }

    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="auth-page">
      <Navbar />

      {/* ===== OLD PREMIUM CSS PRESERVED ===== */}
      <style>{`
        .auth-container {
          min-height: calc(100vh - 140px);
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            linear-gradient(rgba(15, 32, 39, 0.65), rgba(32, 58, 67, 0.65)),
            url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .auth-left { flex: 1; padding: 70px; color: #fff; display: flex; flex-direction: column; justify-content: center; }
        .auth-left h1 { font-size: 42px; font-weight: 900; margin-bottom: 15px; }
        .auth-left p { font-size: 17px; line-height: 1.7; max-width: 450px; opacity: 0.95; }
        .auth-features { margin-top: 40px; }
        .auth-features div { margin-bottom: 15px; font-size: 16px; }
        .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; }
        .auth-card {
          width: 100%;
          max-width: 380px;
          background: rgba(255,255,255,0.97);
          padding: 2px 20px;
          border-radius: 18px;
          box-shadow: 0 22px 45px rgba(0,0,0,0.25);
          animation: slideIn 0.7s ease;
        }
        @keyframes slideIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
        .auth-toggle { display: flex; background: #e9edf5; border-radius: 50px; padding: 6px; margin-bottom: 35px; }
        .toggle-btn { flex: 1; padding: 12px; border: none; background: transparent; border-radius: 50px; font-weight: 700; cursor: pointer; }
        .toggle-btn.active { background: linear-gradient(135deg,#1a73e8,#0f4ec7); color: #fff; }
        h2 { font-size: 30px; font-weight: 800; margin-bottom: 8px; }
        .subtitle { color: #6b7280; margin-bottom: 30px; }
        .input-group { margin-bottom: 18px; }
        .input-group label { font-size: 14px; font-weight: 600; display: block; margin-bottom: 6px; }
        .input-group input, .input-group select { width: 92%; padding: 14px; border-radius: 10px; border: 1px solid #d1d5db; font-size: 15px; }
        .input-row { display: flex; gap: 12px; }
        .auth-options { display: flex; justify-content: space-between; font-size: 14px; margin: 10px 0 20px; }
        .auth-options span { color: #1a73e8; cursor: pointer; font-weight: 600; }
        .auth-submit { width: 100%; padding: 16px; font-size: 17px; font-weight: 800; color: #fff; border: none; border-radius: 12px; background: linear-gradient(135deg,#1a73e8,#0f4ec7); cursor: pointer; }
        .trust-text { text-align: center; font-size: 13px; color: #6b7280; margin-top: 20px; }
        @media(max-width:900px) { .auth-left { display: none; } .auth-container { justify-content: center; } }
      `}</style>

      <div className="auth-container">

        {/* LEFT PANEL */}
        <div className="auth-left">
          <h1>FlyBeyond ✈️</h1>
          <p>Book flights seamlessly, manage your trips, access exclusive offers.</p>
          <div className="auth-features">
            <div>✔ Secure Payments & Bookings</div>
            <div>✔ Real-time Flight Tracking</div>
            <div>✔ Priority Customer Support</div>
            <div>✔ Exclusive Member Deals</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-right">
          <div className="auth-card">

            <div className="auth-toggle">
              <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
              <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
            </div>

            <h2>{isLogin ? 'Sign in to your account' : 'Create your account'}</h2>
            <p className="subtitle">{isLogin ? 'Access bookings & manage trips' : 'Join and start booking flights'}</p>

            <form onSubmit={handleSubmit}>

              {!isLogin && (
                <>
                  <div className="input-group">
                    <label>Full Name</label>
                    <input value={fullName} onChange={e=>setFullName(e.target.value)} />
                  </div>

                  <div className="input-row">
                    <div className="input-group">
                      <label>Mobile</label>
                      <input value={mobile} onChange={e=>setMobile(e.target.value)} />
                    </div>

                    <div className="input-group">
                      <label>Country</label>
                      <select value={country} onChange={e=>setCountry(e.target.value)}>
                        <option>India</option>
                        <option>USA</option>
                        <option>UK</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div className="input-group">
                <label>Email</label>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
              </div>

              {!isLogin && (
                <div className="input-group">
                  <label>Confirm Password</label>
                  <input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} />
                </div>
              )}

              <button className="auth-submit">
                {isLogin ? 'Login Securely' : 'Create Account'}
              </button>

            </form>

            {message && <p style={{ color:'red', marginTop:10, textAlign:'center' }}>{message}</p>}

            <div className="trust-text">
              🔒 Your data is protected with enterprise-grade security
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Auth;
