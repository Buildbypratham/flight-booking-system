// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const AdminDashboard = () => {
//   const [flights, setFlights] = useState([
//     { id: 1, airline: 'Sky Premium', from: 'NYC', to: 'LDN', price: 299 },
//     { id: 2, airline: 'Global Jet', from: 'DEL', to: 'DXB', price: 450 }
//   ]);

//   return (
//     <div className="admin-dashboard">
//       <style>{`
//         .admin-dashboard { background: #f0f2f5; min-height: 100vh; font-family: sans-serif; }
//         .admin-wrapper { max-width: 1200px; margin: 40px auto; padding: 0 20px; }
//         .dashboard-grid { display: grid; grid-template-columns: 350px 1fr; gap: 30px; }
        
//         .admin-card { background: white; padding: 30px; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.04); }
//         .card-header { font-size: 20px; font-weight: 800; margin-bottom: 25px; color: #1a73e8; display: flex; align-items: center; gap: 10px; }
        
//         .admin-input { margin-bottom: 20px; }
//         .admin-input label { display: block; font-size: 12px; font-weight: 700; color: #5f6368; margin-bottom: 8px; text-transform: uppercase; }
//         .admin-input input { width: 100%; padding: 12px; border: 2px solid #f1f3f4; border-radius: 12px; box-sizing: border-box; transition: 0.3s; }
//         .admin-input input:focus { border-color: #1a73e8; outline: none; background: #fff; }

//         .btn-add { background: #1a73e8; color: white; border: none; width: 100%; padding: 15px; border-radius: 12px; font-weight: 800; cursor: pointer; transition: 0.3s; }
//         .btn-add:hover { background: #1557b0; transform: translateY(-2px); box-shadow: 0 10px 20px rgba(26,115,232,0.2); }

//         .flight-table { width: 100%; border-collapse: separate; border-spacing: 0 10px; margin-top: -10px; }
//         .flight-table th { padding: 15px; text-align: left; color: #5f6368; font-size: 13px; font-weight: 700; text-transform: uppercase; }
//         .flight-row { background: white; transition: 0.3s; }
//         .flight-row td { padding: 20px 15px; border-top: 1px solid #f1f3f4; border-bottom: 1px solid #f1f3f4; }
//         .flight-row td:first-child { border-left: 1px solid #f1f3f4; border-radius: 16px 0 0 16px; }
//         .flight-row td:last-child { border-right: 1px solid #f1f3f4; border-radius: 0 16px 16px 0; }
        
//         .badge { background: #e8f0fe; color: #1a73e8; padding: 6px 12px; border-radius: 8px; font-weight: 700; font-size: 12px; }
//         .delete-btn { color: #ea4335; background: #fce8e6; border: none; padding: 8px 15px; border-radius: 8px; font-weight: 700; cursor: pointer; }
//       `}</style>
      
//       <Navbar />
//       <div className="admin-wrapper">
        
//         <h1 style={{fontSize: '32px', fontWeight: '800', marginBottom: '10px'}}>Management Console</h1>
//         <p style={{color: '#5f6368', marginBottom: '40px'}}>Add, modify, or remove flight schedules in real-time.</p>
        
//         <div className="dashboard-grid">
//           <div className="admin-card">
//             <div className="card-header">➕ Create New Flight</div>
//             <div className="admin-input"><label>Airline</label><input type="text" placeholder="e.g. Emirates" /></div>
//             <div className="admin-input"><label>Origin</label><input type="text" placeholder="JFK" /></div>
//             <div className="admin-input"><label>Destination</label><input type="text" placeholder="LHR" /></div>
//             <div className="admin-input"><label>Price ($)</label><input type="number" placeholder="499" /></div>
//             <button className="btn-add">Publish Flight</button>
//           </div>

//           <div>
//             <table className="flight-table">
//               <thead>
//                 <tr>
//                   <th>Airline</th>
//                   <th>Route</th>
//                   <th>Price</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {flights.map(f => (
//                   <tr key={f.id} className="flight-row">
//                     <td style={{fontWeight: '700'}}>{f.airline}</td>
//                     <td style={{color: '#5f6368'}}>{f.from} → {f.to}</td>
//                     <td style={{fontWeight: '800', color: '#1a73e8'}}>${f.price}</td>
//                     <td><span className="badge">Active</span></td>
//                     <td><button className="delete-btn">Remove</button></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default AdminDashboard;





// import React, { useEffect, useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const AdminDashboard = () => {

//   const [flights, setFlights] = useState([]);
//   const [airline,setAirline]=useState('');
//   const [from,setFrom]=useState('');
//   const [to,setTo]=useState('');
//   const [price,setPrice]=useState('');

//   const token = localStorage.getItem("token");
//   const API="http://localhost:8080/api/admin";




// useEffect(() => {
//   const token = localStorage.getItem("token");

//   fetch("http://localhost:8080/api/admin/dashboard", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "application/json",
//     },
//   })
//     .then(res => res.json())
//     .then(data => console.log(data))
//     .catch(err => console.error(err));
// }, []);

//   const addFlight=async()=>{
//     const r=await fetch(`${API}/add-flight`,{
//       method:"POST",
//       headers:{
//         "Content-Type":"application/json",
//         Authorization:`Bearer ${token}`
//       },
//       body:JSON.stringify({airline,source:from,destination:to,price})
//     });
//     const data=await r.json();
//     setFlights([...flights,data]);
//   };

//   const del=async(id)=>{
//     await fetch(`${API}/delete/${id}`,{
//       method:"DELETE",
//       headers:{Authorization:`Bearer ${token}`}
//     });
//     setFlights(flights.filter(f=>f.id!==id));
//   };

//   return (
//     <div className="admin-dashboard">
//       <Navbar />

//       <style>{`
//         .admin-wrapper{max-width:1100px;margin:40px auto;padding:20px}
//         .admin-card{background:white;padding:25px;border-radius:20px;
//           box-shadow:0 10px 30px rgba(0,0,0,0.05);margin-bottom:30px}
//         input{padding:12px;border-radius:10px;border:1px solid #ddd;margin:8px;width:100%}
//         button{padding:12px 18px;border:none;border-radius:10px;background:#1a73e8;color:white;font-weight:700;cursor:pointer}
//         table{width:100%;border-collapse:collapse}
//         th,td{padding:14px;text-align:left;border-bottom:1px solid #eee}
//       `}</style>

//       <div className="admin-wrapper">

//         <h1>Admin Dashboard</h1>

//         <div className="admin-card">
//           <h3>Add Flight</h3>
//           <input placeholder="Airline" onChange={e=>setAirline(e.target.value)} />
//           <input placeholder="From" onChange={e=>setFrom(e.target.value)} />
//           <input placeholder="To" onChange={e=>setTo(e.target.value)} />
//           <input placeholder="Price" type="number" onChange={e=>setPrice(e.target.value)} />
//           <button onClick={addFlight}>Add Flight</button>
//         </div>

//         <div className="admin-card">
//           <h3>Flights</h3>
//           <table>
//             <thead>
//               <tr>
//                 <th>Airline</th>
//                 <th>Route</th>
//                 <th>Price</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {flights.map(f=>(
//                 <tr key={f.id}>
//                   <td>{f.airline}</td>
//                   <td>{f.source} → {f.destination}</td>
//                   <td>₹{f.price}</td>
//                   <td><button onClick={()=>del(f.id)}>Delete</button></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default AdminDashboard;




import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Swal from 'sweetalert2';

const AdminDashboard = () => {

  const [flights, setFlights] = useState([]);
  const [airline,setAirline]=useState('');
  const [from,setFrom]=useState('');
  const [to,setTo]=useState('');
  const [price,setPrice]=useState('');

  const token = localStorage.getItem("token");
  const API="http://localhost:8080/api/admin/flights";

  // Load dashboard check
  useEffect(() => {
    fetch(`${API}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.error(err));
  }, []);

  // ✅ ADD FLIGHT (FINAL FIXED)
  const addFlight = async () => {

    if (!airline || !from || !to || !price) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill all fields!',
        confirmButtonColor: '#e74c3c'
      });
      return;
    }

    try {
      const response = await fetch(`${API}/add`,{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:`Bearer ${token}`
        },
        body:JSON.stringify({
          fromLocation: from,
          toLocation: to,
          price: Number(price),
          flightNumber: airline,      // using airline as flight number
          departureTime: "10:00",
          arrivalTime: "12:00"
        })
      });

      // 👇 HANDLE EMPTY RESPONSE (prevents JSON error)
      if(response.status === 204){
        Swal.fire("Added!", "Flight added successfully", "success");
        return;
      }

      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      setFlights([...flights,data]);

      // Clear inputs
      setAirline('');
      setFrom('');
      setTo('');
      setPrice('');

      Swal.fire({
        icon: 'success',
        title: 'Flight Added!',
        timer: 1800,
        showConfirmButton:false
      });

    } catch(err){
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Failed!',
        text: 'Could not add flight. Check backend.',
        confirmButtonColor: '#e74c3c'
      });
    }
  };

  // DELETE FLIGHT
  const del = async(id)=>{
    try{
      await fetch(`${API}/delete/${id}`,{
        method:"DELETE",
        headers:{Authorization:`Bearer ${token}`}
      });

      setFlights(flights.filter(f=>f.id!==id));

      Swal.fire({
        icon: 'success',
        title: 'Deleted',
        timer:1500,
        showConfirmButton:false
      });

    }catch(err){
      Swal.fire({
        icon: 'error',
        title: 'Delete Failed',
        text: 'Could not delete flight'
      });
    }
  };

  return (
    <div className="admin-dashboard">
      <Navbar />

      <style>{`
        .admin-wrapper{max-width:1100px;margin:40px auto;padding:20px}
        .admin-card{background:white;padding:25px;border-radius:20px;
          box-shadow:0 10px 30px rgba(0,0,0,0.05);margin-bottom:30px}
        input{padding:12px;border-radius:10px;border:1px solid #ddd;margin:8px;width:100%}
        button{padding:12px 18px;border:none;border-radius:10px;background:#1a73e8;color:white;font-weight:700;cursor:pointer}
        table{width:100%;border-collapse:collapse}
        th,td{padding:14px;text-align:left;border-bottom:1px solid #eee}
      `}</style>

      <div className="admin-wrapper">

        <h1>Admin Dashboard</h1>

        <div className="admin-card">
          <h3>Add Flight</h3>

          <input placeholder="Flight Number / Airline"
            value={airline}
            onChange={e=>setAirline(e.target.value)} />

          <input placeholder="From"
            value={from}
            onChange={e=>setFrom(e.target.value)} />

          <input placeholder="To"
            value={to}
            onChange={e=>setTo(e.target.value)} />

          <input placeholder="Price"
            type="number"
            value={price}
            onChange={e=>setPrice(e.target.value)} />

          <button onClick={addFlight}>Add Flight</button>
        </div>

        <div className="admin-card">
          <h3>Flights</h3>
          <table>
            <thead>
              <tr>
                <th>Flight</th>
                <th>Route</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {flights.map(f=>(
                <tr key={f.id}>
                  <td>{f.flightNumber}</td>
                  <td>{f.fromLocation} → {f.toLocation}</td>
                  <td>₹{f.price}</td>
                  <td>
                    <button onClick={()=>del(f.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;