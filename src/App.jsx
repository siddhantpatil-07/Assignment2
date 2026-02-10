import React, { useState, useEffect } from 'react';
import { Moon, Sun, ShieldCheck, Activity, Send, RefreshCw, X } from 'lucide-react';

// Custom CSS for the application (Replaces Tailwind)
const appStyles = `
  :root {
    --primary: #2563eb;
    --primary-hover: #1e40af;
    --bg-body: #f8fafc;
    --bg-card: #ffffff;
    --bg-nav: rgba(255, 255, 255, 0.8);
    --text-main: #1e293b;
    --text-muted: #64748b;
    --border: #e2e8f0;
    --input-bg: #ffffff;
    --shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    --status-success-bg: #f0fdf4;
    --status-success-text: #166534;
    --status-error-bg: #fef2f2;
    --status-error-text: #991b1b;
  }

  .dark {
    --bg-body: #0f172a;
    --bg-card: #1e293b;
    --bg-nav: rgba(30, 41, 59, 0.8);
    --text-main: #f1f5f9;
    --text-muted: #94a3b8;
    --border: #334155;
    --input-bg: #0f172a;
    --shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
    --status-success-bg: rgba(22, 101, 52, 0.2);
    --status-success-text: #4ade80;
    --status-error-bg: rgba(153, 27, 27, 0.2);
    --status-error-text: #f87171;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--bg-body);
    color: var(--text-main);
    transition: background-color 0.3s, color 0.3s;
  }

  .navbar {
    position: sticky;
    top: 0;
    z-index: 50;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--bg-nav);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 800;
    color: var(--primary);
    font-size: 1.25rem;
    text-decoration: none;
  }

  .nav-controls {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .theme-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 50%;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
  }

  .theme-btn:hover {
    background-color: var(--border);
  }

  .view-switcher {
    display: flex;
    background-color: var(--border);
    padding: 0.25rem;
    border-radius: 0.5rem;
    gap: 0.25rem;
  }

  .view-btn {
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    background: none;
    color: var(--text-muted);
    transition: all 0.2s;
  }

  .view-btn.active {
    background-color: var(--bg-card);
    color: var(--primary);
    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
  }

  .container {
    max-width: 900px;
    margin: 3rem auto;
    padding: 0 1.5rem;
  }

  .hero {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .hero h1 {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
    font-weight: 800;
  }

  .hero p {
    color: var(--text-muted);
    font-size: 1.125rem;
  }

  .card {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 1rem;
    padding: 2.5rem;
    box-shadow: var(--shadow);
  }

  .form-group {
    margin-bottom: 1.25rem;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  label {
    display: block;
    font-size: 0.875rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  input, select, textarea {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--border);
    background-color: var(--input-bg);
    color: var(--text-main);
    border-radius: 0.5rem;
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  input:focus, select:focus, textarea:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
  }

  .submit-btn {
    width: 100%;
    background-color: var(--primary);
    color: white;
    font-weight: 700;
    font-size: 1rem;
    padding: 1rem;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1rem;
    transition: background 0.2s, transform 0.1s;
  }

  .submit-btn:hover {
    background-color: var(--primary-hover);
  }

  .submit-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .status-alert {
    padding: 1rem;
    border-radius: 0.5rem;
    text-align: center;
    font-weight: 600;
    margin-bottom: 1.5rem;
    border: 1px solid transparent;
  }

  .status-success {
    background-color: var(--status-success-bg);
    color: var(--status-success-text);
    border-color: rgba(22, 101, 52, 0.1);
  }

  .admin-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }

  .table-wrapper {
    overflow-x: auto;
    border-radius: 0.75rem;
    border: 1px solid var(--border);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }

  th {
    background-color: rgba(0, 0, 0, 0.02);
    padding: 1rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    font-weight: 700;
    color: var(--text-muted);
  }

  td {
    padding: 1rem;
    border-top: 1px solid var(--border);
    font-size: 0.9375rem;
  }

  .badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 700;
    background-color: var(--primary);
    color: white;
  }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 1rem;
  }

  .modal {
    background-color: var(--bg-card);
    width: 100%;
    max-width: 400px;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: var(--shadow);
    border: 1px solid var(--border);
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 640px) {
    .form-row { grid-template-columns: 1fr; }
    .hero h1 { font-size: 1.8rem; }
    .card { padding: 1.5rem; }
    .navbar { padding: 1rem; }
  }

  .animate-spin { animation: spin 1s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
`;

export default function App() {
  // --- State Management ---
  const [isDark, setIsDark] = useState(false);
  const [view, setView] = useState('form');
  const [leads, setLeads] = useState([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminError, setAdminError] = useState('');
  const [formStatus, setFormStatus] = useState({ type: '', msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    fundingAmount: '',
    message: ''
  });

  // --- Theme Logic ---
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // --- Handlers ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', msg: '' });

    setTimeout(() => {
      const newLead = {
        ...formData,
        id: Date.now(),
        submittedAt: new Date().toISOString()
      };
      
      setLeads(prev => [newLead, ...prev]);
      setIsSubmitting(false);
      setFormStatus({ type: 'success', msg: 'Thank you! Your request has been securely recorded.' });
      setFormData({ fullName: '', email: '', phone: '', fundingAmount: '', message: '' });
      
      setTimeout(() => setFormStatus({ type: '', msg: '' }), 5000);
    }, 800);
  };

  const handleAdminNav = () => {
    if (isAdminAuthenticated) {
      setView('admin');
    } else {
      setShowAdminModal(true);
    }
  };

  const validateAdmin = () => {
    if (adminPassInput === 'patil123') {
      setIsAdminAuthenticated(true);
      setShowAdminModal(false);
      setView('admin');
      setAdminError('');
      setAdminPassInput('');
    } else {
      setAdminError('Incorrect password. Access denied.');
    }
  };

  return (
    <div>
      <style>{appStyles}</style>
      
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          <Activity size={24} />
          <span>ARK CAPITAL</span>
        </div>

        <div className="nav-controls">
          <button onClick={() => setIsDark(!isDark)} className="theme-btn">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="view-switcher">
            <button 
              onClick={() => setView('form')}
              className={`view-btn ${view === 'form' ? 'active' : ''}`}
            >
              Contact
            </button>
            <button 
              onClick={handleAdminNav}
              className={`view-btn ${view === 'admin' ? 'active' : ''}`}
            >
              Admin
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container">
        
        {view === 'form' ? (
          <div>
            <div className="hero">
              <h1>Secure Funding Solutions</h1>
              <p>Submit your details for a business financing evaluation.</p>
            </div>

            <div className="card">
              {formStatus.msg && (
                <div className={`status-alert ${formStatus.type === 'success' ? 'status-success' : ''}`}>
                  {formStatus.msg}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Business Email</label>
                    <input 
                      type="email" name="email" required value={formData.email} onChange={handleInputChange}
                      placeholder="john@company.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" name="phone" required value={formData.phone} onChange={handleInputChange}
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Funding Goal (INR)</label>
                  <select 
                    name="fundingAmount" required value={formData.fundingAmount} onChange={handleInputChange}
                  >
                    <option value="">Select range...</option>
                    <option value="₹50,000 - ₹5 Lakh">₹50,000 - ₹5 Lakh</option>
                    <option value="₹5 Lakh - ₹25 Lakh">₹5 Lakh - ₹25 Lakh</option>
                    <option value="₹25 Lakh - ₹1 Crore">₹25 Lakh - ₹1 Crore</option>
                    <option value="₹1 Crore+">₹1 Crore+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Notes (Optional)</label>
                  <textarea 
                    name="message" rows="3" value={formData.message} onChange={handleInputChange}
                    placeholder="Tell us about your business goals..."
                  ></textarea>
                </div>

                <button type="submit" disabled={isSubmitting} className="submit-btn">
                  {isSubmitting ? <RefreshCw size={18} className="animate-spin" /> : <Send size={18} />}
                  {isSubmitting ? 'Processing...' : 'Request Funding Offer'}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div>
            <div className="admin-header">
              <div>
                <h1 style={{margin: 0, fontSize: '2rem'}}>Lead Management</h1>
                <p style={{color: 'var(--text-muted)', marginTop: '0.25rem'}}>Active submissions: {leads.length}</p>
              </div>
              <button 
                onClick={() => setLeads([])} 
                style={{background: 'none', border: 'none', color: '#ef4444', fontWeight: 600, cursor: 'pointer'}}
              >
                Clear Local List
              </button>
            </div>

            <div className="table-wrapper card" style={{padding: 0}}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Client Name</th>
                    <th>Funding Goal</th>
                    <th>Contact</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.length > 0 ? leads.map(lead => (
                    <tr key={lead.id}>
                      <td>{new Date(lead.submittedAt).toLocaleDateString()}</td>
                      <td style={{fontWeight: 700}}>{lead.fullName}</td>
                      <td>
                        <span className="badge">{lead.fundingAmount}</span>
                      </td>
                      <td>
                        <div style={{display: 'flex', flexDirection: 'column'}}>
                          <span>{lead.phone}</span>
                          <span style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{lead.email}</span>
                        </div>
                      </td>
                      <td style={{color: '#22c55e', fontWeight: 700, fontSize: '0.75rem'}}>● NEW</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="5" style={{padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic'}}>
                        No submissions available in this session.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Admin Auth Modal */}
      {showAdminModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2 style={{margin: 0}}>Admin Access</h2>
                <p style={{color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0}}>Authentication required.</p>
              </div>
              <button onClick={() => setShowAdminModal(false)} style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)'}}>
                <X size={20} />
              </button>
            </div>

            {adminError && (
              <div style={{backgroundColor: 'var(--status-error-bg)', color: 'var(--status-error-text)', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.75rem', fontWeight: 700, marginBottom: '1rem', border: '1px solid var(--status-error-text)'}}>
                {adminError}
              </div>
            )}

            <input 
              type="password" 
              value={adminPassInput}
              onChange={(e) => setAdminPassInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && validateAdmin()}
              placeholder="Enter password"
              style={{marginBottom: '1.5rem'}}
            />

            <div style={{display: 'flex', gap: '0.75rem'}}>
              <button onClick={() => setShowAdminModal(false)} style={{flex: 1, padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 700}}>
                Cancel
              </button>
              <button onClick={validateAdmin} className="submit-btn" style={{flex: 1, margin: 0, padding: '0.75rem'}}>
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}