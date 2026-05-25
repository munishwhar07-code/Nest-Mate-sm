import { useEffect, useState } from "react";

export default function BookingsList() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then(r => r.json())
      .then(data => setBookings(data.data));
  }, []);
console.log("Bookings:", bookings);
  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Bookings</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>PG Name</th>
            <th>City</th>
            <th>Check In</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings?.map(b => (
            <tr key={b._id}>
              <td>{b.studentName}</td>
              <td>{b.studentPhone}</td>
              <td>{b.studentEmail}</td>
              <td>{b.pg?.name}</td>
              <td>{b.pg?.city}</td>
              <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}