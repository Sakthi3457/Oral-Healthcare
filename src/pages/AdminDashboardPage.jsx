import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, ShieldAlert, Calendar, Trash2, Eye } from 'lucide-react';
import { adultQuestions, childrenQuestions } from '../data/questions';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('submissions') || '[]');
    setSubmissions(data);
  }, []);

  const handleLogout = () => {
    navigate('/');
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete all user information? This action cannot be undone.')) {
      localStorage.removeItem('submissions');
      setSubmissions([]);
    }
  };

  const filteredSubmissions = submissions.filter(sub => {
    if (filter === 'all') return true;
    if (filter === 'high') return sub.riskLevel === 'High';
    if (filter === 'medium') return sub.riskLevel === 'Medium';
    if (filter === 'low') return sub.riskLevel === 'Low';
    if (filter === 'appointment') return sub.appointment !== null;
    return true;
  });

  const downloadCSV = () => {
    if (submissions.length === 0) return;
    
    const headers = ['Date', 'Type', 'Patient Name', 'Age', 'Gender', 'Disability', 'Risk Level', 'Appointment'];
    const rows = filteredSubmissions.map(sub => [
      new Date(sub.date).toLocaleDateString(),
      sub.type,
      sub.patientDetails.patientName,
      sub.patientDetails.patientAge,
      sub.patientDetails.patientGender,
      sub.patientDetails.disabilityType,
      sub.riskLevel,
      sub.appointment ? new Date(sub.appointment).toLocaleDateString() : 'None'
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "oral_health_assessments.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Analytics Calculation
  const totalCount = submissions.length;
  const highCount = submissions.filter(s => s.riskLevel === 'High').length;
  const mediumCount = submissions.filter(s => s.riskLevel === 'Medium').length;
  const lowCount = submissions.filter(s => s.riskLevel === 'Low').length;
  
  const getPercentage = (count) => totalCount === 0 ? 0 : Math.round((count / totalCount) * 100);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)', position: 'relative' }}>
      
      {/* Report Modal */}
      {selectedReport && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card animate-slide-up" style={{ width: '100%', maxWidth: '700px', maxHeight: '85vh', overflowY: 'auto', position: 'relative', borderTop: '5px solid var(--color-primary-dark)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, color: 'var(--color-primary-dark)', fontSize: '1.25rem' }}>Detailed Report</h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Patient: {selectedReport.patientDetails.patientName}</p>
              </div>
              <button 
                onClick={() => setSelectedReport(null)} 
                style={{ background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer', color: 'var(--color-text-light)', lineHeight: '1' }}
              >
                &times;
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem', fontSize: '0.9rem', backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: '8px' }}>
              <div><strong>Age:</strong> {selectedReport.patientDetails.patientAge}</div>
              <div><strong>Type:</strong> <span style={{ textTransform: 'capitalize' }}>{selectedReport.type}</span></div>
              <div><strong>Risk:</strong> <span style={{ fontWeight: 'bold', color: selectedReport.riskLevel === 'High' ? '#E53E3E' : selectedReport.riskLevel === 'Medium' ? '#DD6B20' : '#38A169' }}>{selectedReport.riskLevel}</span></div>
            </div>

            <div>
              <h4 style={{ marginBottom: '1rem', color: 'var(--color-text)', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>Questionnaire Responses</h4>
              {(() => {
                const questions = selectedReport.type === 'children' ? childrenQuestions : adultQuestions;
                return questions.map(q => {
                  const answer = selectedReport.answers[q.id];
                  if (!answer) return null;
                  return (
                    <div key={q.id} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px dotted #E2E8F0' }}>
                      <div style={{ fontWeight: '500', marginBottom: '0.35rem', fontSize: '0.95rem' }}>{q.text}</div>
                      <div style={{ color: 'var(--color-primary-dark)', fontWeight: '600' }}>
                        {Array.isArray(answer) ? answer.join(', ') : answer}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Top Header */}
      <div style={{ backgroundColor: 'var(--color-secondary)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ShieldAlert color="var(--color-primary-light)" size={24} />
          <h2 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
            Clinical Admin Dashboard
          </h2>
        </div>
        <button 
          onClick={handleLogout} 
          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.4)', color: 'white', padding: '0.25rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      <div className="container animate-fade-in py-5" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Analytics Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="card text-center" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary-dark)', margin: 0 }}>{totalCount}</h3>
            <p className="text-text-light" style={{ fontSize: '0.9rem', margin: 0 }}>Total Assessments</p>
          </div>
          
          {/* Visual Graph Card */}
          <div className="card md:col-span-3" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1rem' }}>Risk Level Distribution</h3>
            {totalCount === 0 ? (
              <p className="text-text-light" style={{ fontSize: '0.85rem' }}>No data available yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                
                {/* High Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ width: '60px', fontSize: '0.85rem', fontWeight: '500' }}>High ({highCount})</span>
                  <div style={{ flexGrow: 1, backgroundColor: '#FED7D7', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ width: `${getPercentage(highCount)}%`, backgroundColor: '#E53E3E', height: '100%', transition: 'width 1s ease-out' }}></div>
                  </div>
                  <span style={{ width: '40px', fontSize: '0.85rem', textAlign: 'right' }}>{getPercentage(highCount)}%</span>
                </div>

                {/* Medium Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ width: '60px', fontSize: '0.85rem', fontWeight: '500' }}>Med ({mediumCount})</span>
                  <div style={{ flexGrow: 1, backgroundColor: '#FEEBC8', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ width: `${getPercentage(mediumCount)}%`, backgroundColor: '#DD6B20', height: '100%', transition: 'width 1s ease-out' }}></div>
                  </div>
                  <span style={{ width: '40px', fontSize: '0.85rem', textAlign: 'right' }}>{getPercentage(mediumCount)}%</span>
                </div>

                {/* Low Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ width: '60px', fontSize: '0.85rem', fontWeight: '500' }}>Low ({lowCount})</span>
                  <div style={{ flexGrow: 1, backgroundColor: '#C6F6D5', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ width: `${getPercentage(lowCount)}%`, backgroundColor: '#38A169', height: '100%', transition: 'width 1s ease-out' }}></div>
                  </div>
                  <span style={{ width: '40px', fontSize: '0.85rem', textAlign: 'right' }}>{getPercentage(lowCount)}%</span>
                </div>

              </div>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="flex justify-between items-center mb-4">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Filter by:</span>
              <select 
                className="form-control" 
                style={{ width: 'auto', padding: '0.4rem 2rem 0.4rem 1rem' }}
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Submissions</option>
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="low">Low Risk</option>
                <option value="appointment">Requested Appointments</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-outline flex items-center gap-2" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderColor: '#E53E3E', color: '#E53E3E' }} onClick={handleClearData}>
                <Trash2 size={16} /> Clear Data
              </button>
              <button className="btn btn-primary flex items-center gap-2" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={downloadCSV}>
                <Download size={16} /> Export CSV
              </button>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '2px solid #E2E8F0', textAlign: 'left' }}>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600' }}>Date</th>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600' }}>Patient</th>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600' }}>Type</th>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600' }}>Risk Level</th>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600' }}>Appointment</th>
                  <th style={{ padding: '1rem', color: '#4A5568', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#718096' }}>
                      No submissions found matching criteria.
                    </td>
                  </tr>
                ) : (
                  filteredSubmissions.map(sub => (
                    <tr key={sub.id} style={{ borderBottom: '1px solid #E2E8F0' }}>
                      <td style={{ padding: '1rem' }}>{new Date(sub.date).toLocaleDateString()}</td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ fontWeight: '500' }}>{sub.patientDetails.patientName}</div>
                        <div style={{ fontSize: '0.8rem', color: '#718096' }}>Age: {sub.patientDetails.patientAge}</div>
                      </td>
                      <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{sub.type}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          backgroundColor: sub.riskLevel === 'High' ? '#FED7D7' : sub.riskLevel === 'Medium' ? '#FEEBC8' : '#C6F6D5',
                          color: sub.riskLevel === 'High' ? '#C53030' : sub.riskLevel === 'Medium' ? '#C05621' : '#2F855A',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.8rem',
                          fontWeight: '600'
                        }}>
                          {sub.riskLevel}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        {sub.appointment ? (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-primary-dark)', fontWeight: '500' }}>
                            <Calendar size={14} /> {new Date(sub.appointment).toLocaleDateString()}
                          </span>
                        ) : (
                          <span style={{ color: '#A0AEC0', fontSize: '0.85rem' }}>None</span>
                        )}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <button 
                          className="btn btn-outline flex items-center justify-center gap-1"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', marginLeft: 'auto' }}
                          onClick={() => setSelectedReport(sub)}
                        >
                          <Eye size={14} /> View Report
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboardPage;
