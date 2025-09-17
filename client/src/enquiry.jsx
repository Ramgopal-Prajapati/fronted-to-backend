// import React, { useState } from "react";

// const Enquiry = () => {

// let saveEntry=(e)=>{

//     e.preventDefault();

//     let DatForm={
//          name: e.target.name.value,
//     email: e.target.email.value,
//     phone: e.target.phone.value,
//     message: e.target.message.value
//     }


//     axios.post("http://localhost:3000/api/web/insert",DatForm).then((res)=>{
//       console.log(res.data)
//     })
// }

//   const [enquiries, setEnquiries] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (editIndex !== null) {
//       const updated = [...enquiries];
//       updated[editIndex] = formData;
//       setEnquiries(updated);
//       setEditIndex(null);
//     } else {
//       setEnquiries([...enquiries, formData]);
//     }

//     setFormData({ name: "", email: "", phone: "", message: "" });
//   };

//   const handleDelete = (index) => {
//     const updated = enquiries.filter((_, i) => i !== index);
//     setEnquiries(updated);
//   };

//   const handleEdit = (index) => {
//     setFormData(enquiries[index]);
//     setEditIndex(index);
//   };

//   return (
//     <div className="main-container">
//       {/* Left: Form */}
//       <div className="form-section">
//         <h2>Enquiry Form</h2>
//         <form onSubmit={saveEntry}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Enter your phone number"
//             value={formData.phone}
//             onChange={handleChange}
//             required
//           />
//           <textarea
//             name="message"
//             placeholder="Enter your message"
//             rows="4"
//             value={formData.message}
//             onChange={handleChange}
//             required
//           ></textarea>
//           <button type="submit">
//             {editIndex !== null ? "Update" : "Submit"}
//           </button>
//         </form>
//       </div>

//       {/* Right: Table */}
//       <div className="table-section">
//         <h2>Enquiry Data</h2>
//         {enquiries.length > 0 ? (
//           <table>
//             <thead>
//               <tr>
//                 <th>S.No</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Message</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {enquiries.map((enq, index) => (
//                 <tr key={index}>
//                   <td>{index + 1}</td>
//                   <td>{enq.name}</td>
//                   <td>{enq.email}</td>
//                   <td>{enq.phone}</td>
//                   <td>{enq.message}</td>
//                   <td>
//                     <button
//                       className="edit-btn"
//                       onClick={() => handleEdit(index)}
//                     >
//                       Edit
//                     </button>
//                     <button
//                       className="delete-btn"
//                       onClick={() => handleDelete(index)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         ) : (
//           <p className="no-data">No enquiries yet.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Enquiry;
















import React, { useState } from "react";
import axios from "axios";

const Enquiry = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [enquiries, setEnquiries] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Save entry to backend
  const saveEntry = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/api/web/insert", formData)
      .then((res) => {
        console.log(res.data);

        if (editIndex !== null) {
          const updated = [...enquiries];
          updated[editIndex] = formData;
          setEnquiries(updated);
          setEditIndex(null);
        } else {
          setEnquiries([...enquiries, formData]);
        }

        setFormData({ name: "", email: "", phone: "", message: "" });
      })
      .catch((err) => console.error(err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleDelete = (index) => {
    const updated = enquiries.filter((_, i) => i !== index);
    setEnquiries(updated);
  };

  const handleEdit = (index) => {
    setFormData(enquiries[index]);
    setEditIndex(index);
  };

  return (
    <div className="main-container">
      {/* Left: Form */}
      <div className="form-section">
        <h2>Enquiry Form</h2>
        <form onSubmit={saveEntry}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Enter your message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">
            {editIndex !== null ? "Update" : "Submit"}
          </button>
        </form>
      </div>

      {/* Right: Table */}
      <div className="table-section">
        <h2>Enquiry Data</h2>
        {enquiries.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enq, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{enq.name}</td>
                  <td>{enq.email}</td>
                  <td>{enq.phone}</td>
                  <td>{enq.message}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(index)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No enquiries yet.</p>
        )}
      </div>
    </div>
  );
};

export default Enquiry;

