import React, { useEffect, useState } from "react";

function FacultyDashboard() {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/fees")
      .then(res => res.json())
      .then(data => setFees(data));
  }, []);

  const markPaid = (id) => {
    fetch(`http://localhost:5000/api/fees/${id}/pay`, { method: "POST" })
      .then(() => {
        setFees(fees.map(f => f.id === id ? { ...f, first_Year_Due: 0 } : f));
      });
  };

  return (
    <div className="box">
      <h2>Faculty Dashboard</h2>
      <table className="table">
        <thead>
          <tr>
            <th>PIN</th>
            <th>Name</th>
            <th>Branch</th>
            <th>Due</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {fees.map(f => (
            <tr key={f.id}>
              <td>{f.PIN}</td>
              <td>{f.Student_Name}</td>
              <td>{f.Branch}</td>
              <td>₹{f.first_Year_Due}</td>
              <td>
                {f.first_Year_Due > 0 ? (
                  <button onClick={() => markPaid(f.id)}>Mark Paid</button>
                ) : (
                  "Paid"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FacultyDashboard;