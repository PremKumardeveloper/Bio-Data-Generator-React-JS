import React, { useState } from 'react';
import './App.css';

function ColorForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    Gender: '',
    color: '',
  });

  const [submissions, setSubmissions] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, Gender, color } = formData;
    if (!name || !email || !Gender || !color) {
      alert('Please fill in all fields.');
      return;
    }

    if (editIndex !== null) {
      const updated = [...submissions];
      updated[editIndex] = { ...formData };
      setSubmissions(updated);
      setEditIndex(null);
    } else {
      setSubmissions([...submissions, formData]);
    }

    setFormData({ name: '', email: '', Gender: '', color: '' });
  };

  const handleEdit = (index) => {
    setFormData(submissions[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = [...submissions];
    updated.splice(index, 1);
    setSubmissions(updated);
  };

  const handleClickMe = (index) => {
    const updated = [...submissions];
    updated[index] = { ...updated[index], highlight: true };
    setSubmissions(updated);
  };

  return (
    <div className="form-container">
      <h2>Name index</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Email:</label>
        <input name="email" type="email" value={formData.email} onChange={handleChange} required />

        <label>Gender:</label>
        <div className="radio-group">
          {['Male', 'Female', 'Other'].map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="Gender" 
                value={option}
                checked={formData.Gender === option}
                onChange={handleChange}
              />
              {option}
            </label>
          ))}
        </div>

        <label>Color <span style={{ color: 'red' }}>*</span>:</label>
        <select name="color" value={formData.color} onChange={handleChange} required>
          <option value="">--Select--</option>
          {['Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Orange', 'Pink', 'Brown', 'Gray', 'Cyan', 'Magenta']
            .map((clr) => (
              <option key={clr} value={clr}>{clr}</option>
            ))}
        </select>

        <button type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
      </form>

      <h3>Submitted Data</h3>
      {submissions.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Sl-No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Color</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((entry, index) => (
              <tr
                key={index}
                style={{
                  backgroundColor: entry.highlight ? entry.color.toLowerCase() : 'transparent',
                  color: entry.highlight ? 'white' : 'black'
                }}
              >
                <td>{index + 1}</td>
                <td>{entry.name}</td>
                <td>{entry.email}</td>
                <td>{entry.Gender}</td>
                <td>{entry.color}</td>
                <td>
                  <button className="edit" onClick={() => handleEdit(index)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(index)}>Delete</button>
                  <button className="clickme" onClick={() => handleClickMe(index)}>Click Me</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No submissions yet.</p>
      )}
    </div>
  );
}

export default ColorForm;
