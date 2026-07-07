import React, { useState } from 'react';
import { submitComplaint } from '../services/api';
import { Toast } from '../components/UI';

const inputStyle = {
  width: '100%', padding: '10px 14px', border: '1px solid #d1d5db',
  borderRadius: '8px', fontSize: '14px', outline: 'none',
  transition: 'border-color 0.2s', boxSizing: 'border-box',
  fontFamily: 'Inter, sans-serif',
};

const labelStyle = { display: 'block', marginBottom: '6px', fontWeight: '500', color: '#374151', fontSize: '14px' };

const ComplaintForm = () => {
  const [form, setForm] = useState({ name: '', email: '', complaintText: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [result, setResult] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.complaintText.trim()) errs.complaintText = 'Complaint text is required';
    else if (form.complaintText.trim().length < 10) errs.complaintText = 'Minimum 10 characters required';
    return errs;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    setLoading(true);
    try {
      const { data } = await submitComplaint(form);
      setResult(data.data);
      setForm({ name: '', email: '', complaintText: '' });
      setToast({ message: 'Complaint submitted successfully!', type: 'success' });
    } catch (err) {
      const msg = err.response?.data?.errors?.[0] || err.response?.data?.message || 'Submission failed';
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)', padding: '40px 20px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🧠</div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937', margin: '0 0 8px' }}>
            Submit a Complaint
          </h1>
          <p style={{ color: '#6b7280', margin: 0 }}>
            Our AI engine will automatically classify and prioritize your complaint.
          </p>
        </div>

        {/* Form Card */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          <form onSubmit={handleSubmit} noValidate>
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Full Name *</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="Enter your full name"
                style={{ ...inputStyle, borderColor: errors.name ? '#ef4444' : '#d1d5db' }}
              />
              {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', margin: '4px 0 0' }}>{errors.name}</p>}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Email Address <span style={{ color: '#9ca3af', fontWeight: '400' }}>(optional)</span></label>
              <input
                name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="your@email.com"
                style={{ ...inputStyle, borderColor: errors.email ? '#ef4444' : '#d1d5db' }}
              />
              {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', margin: '4px 0 0' }}>{errors.email}</p>}
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Complaint Details *</label>
              <textarea
                name="complaintText" value={form.complaintText} onChange={handleChange}
                placeholder="Describe your complaint in detail... (minimum 10 characters)"
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', borderColor: errors.complaintText ? '#ef4444' : '#d1d5db' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                {errors.complaintText
                  ? <p style={{ color: '#ef4444', fontSize: '12px', margin: 0 }}>{errors.complaintText}</p>
                  : <span />}
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>{form.complaintText.length}/2000</span>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              style={{
                width: '100%', padding: '12px', background: loading ? '#a5b4fc' : '#6366f1',
                color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px',
                fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s', fontFamily: 'Inter, sans-serif',
              }}
            >
              {loading ? '⏳ Analyzing & Submitting...' : '🚀 Submit Complaint'}
            </button>
          </form>
        </div>

        {/* Result Card */}
        {result && (
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '24px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)', marginTop: '24px',
            border: '1px solid #e0e7ff',
          }}>
            <h3 style={{ margin: '0 0 16px', color: '#1f2937', fontSize: '16px', fontWeight: '600' }}>
              ✅ Complaint Analyzed & Submitted
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { label: 'Category', value: result.category },
                { label: 'Priority', value: result.priority },
                { label: 'Sentiment', value: result.sentiment },
                { label: 'Status', value: result.status },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: '#f9fafb', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>{label}</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>{value}</div>
                </div>
              ))}
            </div>
            {result.keywords?.length > 0 && (
              <div style={{ marginTop: '12px' }}>
                <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase', marginBottom: '8px' }}>Detected Keywords</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {result.keywords.map((kw) => (
                    <span key={kw} style={{ background: '#eef2ff', color: '#6366f1', padding: '2px 10px', borderRadius: '999px', fontSize: '12px' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default ComplaintForm;
