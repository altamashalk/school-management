import { useEffect, useState } from 'react';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await fetch('/api/getSchools');
        const data = await res.json();
        setSchools(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSchools();
  }, []);

  return (
    <div className="container">
      <h1>All Schools</h1>
      <div className="card-container">
        {schools.map((school) => (
          <div key={school.id} className="card">
            <img src={school.image} alt={school.name} />
            <div className="card-body">
              <h2>{school.name}</h2>
              <p><strong>Address:</strong> {school.address}</p>
              <p><strong>City:</strong> {school.city}</p>
              <p><strong>State:</strong> {school.state}</p>
              <p><strong>Contact:</strong> {school.contact}</p>
              <p><strong>Email:</strong> {school.email_id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
