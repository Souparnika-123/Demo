import React, { useState, useEffect } from 'react';

const EmployeeTable = ({ onLogout }) => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', position: '', salary: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('employees') || '[]');
    setEmployees(saved);
  }, []);

  const saveEmployees = (newEmployees) => {
    setEmployees(newEmployees);
    localStorage.setItem('employees', JSON.stringify(newEmployees));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      const updated = employees.map(emp =>
        emp.id === editId ? { ...form, id: editId } : emp
      );
      saveEmployees(updated);
      setEditId(null);
    } else {
      const newEmployee = { ...form, id: Date.now() };
      saveEmployees([...employees, newEmployee]);
    }
    setForm({ name: '', email: '', position: '', salary: '' });
  };

  const handleEdit = (employee) => {
    setForm(employee);
    setEditId(employee.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this employee?')) {
      saveEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  
  const containerStyle = {
    minHeight: '100vh',
    padding: '40px 20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  const contentStyle = {
    maxWidth: 1000,
    margin: '0 auto',
    padding: 30,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    color: '#000', 
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  };

  const logoutBtnStyle = {
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const formStyle = {
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.8)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    marginBottom: 30,
    color: '#000',
  };

  const inputStyle = {
    padding: 10,
    borderRadius: 6,
    border: '1px solid rgba(0,0,0,0.2)',
    backgroundColor: 'rgba(255,255,255,0.9)',
    color: '#000',
    fontSize: 15,
  };

  const submitBtnStyle = {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: 10,
  };

  const cancelBtnStyle = {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.8)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  };

  const thStyle = {
    padding: 12,
    backgroundColor: 'rgba(0,123,255,0.8)',
    color: '#000', 
    textAlign: 'left',
  };

  const tdStyle = {
    padding: 12,
    borderBottom: '1px solid rgba(0,0,0,0.2)',
    color: '#000', 
  };

  const actionBtnStyle = (color) => ({
    padding: '6px 12px',
    backgroundColor: color,
    color: color === '#ffc107' ? '#000' : '#fff',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
    marginRight: 5,
    fontSize: 14,
  });

  const emptyMsgStyle = {
    textAlign: 'center',
    marginTop: 20,
    color: '#000',
    fontStyle: 'italic',
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={headerStyle}>
          <h2>Employee Management</h2>
          <button onClick={onLogout} style={logoutBtnStyle}>Logout</button>
        </div>

        <form onSubmit={handleSubmit} style={formStyle}>
          <h3>{editId ? 'Edit Employee' : 'Add Employee'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 15, marginTop: 10 }}>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Position"
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              required
              style={inputStyle}
            />
            <input
              type="number"
              placeholder="Salary"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
              required
              style={inputStyle}
            />
          </div>
          <div style={{ marginTop: 20 }}>
            <button type="submit" style={submitBtnStyle}>
              {editId ? 'Update' : 'Add'} Employee
            </button>
            {editId && (
              <button
                type="button"
                onClick={() => { setEditId(null); setForm({ name: '', email: '', position: '', salary: '' }); }}
                style={cancelBtnStyle}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Position</th>
              <th style={thStyle}>Salary</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td style={tdStyle}>{emp.name}</td>
                <td style={tdStyle}>{emp.email}</td>
                <td style={tdStyle}>{emp.position}</td>
                <td style={tdStyle}>${emp.salary}</td>
                <td style={tdStyle}>
                  <button onClick={() => handleEdit(emp)} style={actionBtnStyle('#ffc107')}>Edit</button>
                  <button onClick={() => handleDelete(emp.id)} style={actionBtnStyle('#dc3545')}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && <p style={emptyMsgStyle}>No employees found. Add some employees to get started.</p>}
      </div>
    </div>
  );
};

export default EmployeeTable;