import React, { useState, useEffect, useCallback } from 'react';
import { getComplaints, updateComplaintStatus, getAnalytics } from '../services/api';
import { PriorityBadge, StatusBadge, CategoryBadge, SentimentBadge } from '../components/Badges';
import { LoadingOverlay, Toast } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { formatDate, CATEGORY_CONFIG } from '../utils/constants';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#f59e0b', '#8b5cf6', '#6b7280', '#22c55e', '#ef4444', '#3b82f6'];

const Select = ({ value, onChange, options, placeholder }) => (
  <select
    value={value} onChange={(e) => onChange(e.target.value)}
    style={{
      padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '8px',
      fontSize: '13px', background: '#fff', cursor: 'pointer', outline: 'none',
      color: value ? '#374151' : '#9ca3af',
    }}
  >
    <option value="">{placeholder}</option>
    {options.map((o) => <option key={o} value={o}>{o}</option>)}
  </select>
);

const StatCard = ({ label, value, icon, color }) => (
  <div style={{
    background: '#fff', borderRadius: '12px', padding: '20px',
    boxShadow: '0 1px 8px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '16px',
  }}>
    <div style={{ fontSize: '32px', background: `${color}15`, padding: '10px', borderRadius: '10px' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937' }}>{value}</div>
      <div style={{ fontSize: '13px', color: '#6b7280' }}>{label}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const { admin } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [filters, setFilters] = useState({ category: '', priority: '', status: '', sort: 'latest', search: '' });
  const [searchInput, setSearchInput] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, page: pagination.page, limit: 10 };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const [cRes, aRes] = await Promise.all([getComplaints(params), getAnalytics()]);
      setComplaints(cRes.data.data);
      setPagination(cRes.data.pagination);
      setAnalytics(aRes.data.data);
    } catch {
      setToast({ message: 'Failed to load data', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page]); // eslint-disable-line

  useEffect(() => { fetchData(); }, [filters, pagination.page]); // eslint-disable-line

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    handleFilterChange('search', searchInput);
  };

  const handleStatusUpdate = async (id, status) => {
    if (!admin) return setToast({ message: 'Login as admin to update status', type: 'error' });
    setUpdatingId(id);
    try {
      await updateComplaintStatus(id, status);
      setComplaints((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
      setToast({ message: 'Status updated successfully', type: 'success' });
    } catch {
      setToast({ message: 'Failed to update status', type: 'error' });
    } finally {
      setUpdatingId(null);
    }
  };

  const chartData = (arr) => arr?.map((item) => ({ name: item._id, value: item.count })) || [];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '32px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', margin: '0 0 4px' }}>
            📊 Admin Dashboard
          </h1>
          <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
            Monitor, filter, and manage all complaints in real-time.
          </p>
        </div>

        {/* Analytics Summary */}
        {analytics && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
              <StatCard label="Total Complaints" value={analytics.total} icon="📋" color="#6366f1" />
              <StatCard label="High Priority" value={analytics.byPriority.find((p) => p._id === 'High')?.count || 0} icon="🔴" color="#ef4444" />
              <StatCard label="Pending" value={analytics.byStatus.find((s) => s._id === 'Pending')?.count || 0} icon="⏳" color="#f59e0b" />
              <StatCard label="Resolved" value={analytics.byStatus.find((s) => s._id === 'Resolved')?.count || 0} icon="✅" color="#22c55e" />
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
              <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Complaints by Category</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData(analytics.byCategory)}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Priority Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={chartData(analytics.byPriority)} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                      {chartData(analytics.byPriority).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* Filters */}
        <div style={{
          background: '#fff', borderRadius: '12px', padding: '16px 20px',
          boxShadow: '0 1px 8px rgba(0,0,0,0.06)', marginBottom: '20px',
          display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center',
        }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', flex: '1', minWidth: '200px' }}>
            <input
              value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
              placeholder="🔍 Search complaints..."
              style={{
                flex: 1, padding: '8px 12px', border: '1px solid #d1d5db',
                borderRadius: '8px', fontSize: '13px', outline: 'none',
              }}
            />
            <button type="submit" style={{
              padding: '8px 16px', background: '#6366f1', color: '#fff',
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px',
            }}>Search</button>
          </form>

          <Select value={filters.category} onChange={(v) => handleFilterChange('category', v)}
            options={Object.keys(CATEGORY_CONFIG)} placeholder="All Categories" />
          <Select value={filters.priority} onChange={(v) => handleFilterChange('priority', v)}
            options={['High', 'Medium', 'Low']} placeholder="All Priorities" />
          <Select value={filters.status} onChange={(v) => handleFilterChange('status', v)}
            options={['Pending', 'In Progress', 'Resolved']} placeholder="All Statuses" />
          <Select value={filters.sort} onChange={(v) => handleFilterChange('sort', v)}
            options={['latest', 'oldest', 'priority']} placeholder="Sort by" />

          {(filters.category || filters.priority || filters.status || filters.search) && (
            <button onClick={() => { setFilters({ category: '', priority: '', status: '', sort: 'latest', search: '' }); setSearchInput(''); }}
              style={{ padding: '8px 12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>
              Clear Filters
            </button>
          )}
        </div>

        {/* Table */}
        <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {loading ? (
            <LoadingOverlay />
          ) : complaints.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
              <p>No complaints found matching your filters.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                    {['Name', 'Complaint', 'Category', 'Priority', 'Sentiment', 'Status', 'Date', 'Action'].map((h) => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '600', color: '#6b7280', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((c, i) => (
                    <tr key={c._id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500', color: '#1f2937', whiteSpace: 'nowrap' }}>
                        <div>{c.name}</div>
                        {c.email && <div style={{ fontSize: '11px', color: '#9ca3af' }}>{c.email}</div>}
                      </td>
                      <td style={{ padding: '12px 16px', maxWidth: '220px' }}>
                        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#374151' }} title={c.complaintText}>
                          {c.complaintText}
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}><CategoryBadge category={c.category} /></td>
                      <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}><PriorityBadge priority={c.priority} /></td>
                      <td style={{ padding: '12px 16px', textAlign: 'center' }}><SentimentBadge sentiment={c.sentiment} /></td>
                      <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}><StatusBadge status={c.status} /></td>
                      <td style={{ padding: '12px 16px', color: '#6b7280', whiteSpace: 'nowrap', fontSize: '12px' }}>{formatDate(c.createdAt)}</td>
                      <td style={{ padding: '12px 16px' }}>
                        {admin ? (
                          <select
                            value={c.status}
                            onChange={(e) => handleStatusUpdate(c._id, e.target.value)}
                            disabled={updatingId === c._id}
                            style={{
                              padding: '4px 8px', border: '1px solid #d1d5db', borderRadius: '6px',
                              fontSize: '12px', cursor: 'pointer', background: '#fff',
                            }}
                          >
                            {['Pending', 'In Progress', 'Resolved'].map((s) => <option key={s}>{s}</option>)}
                          </select>
                        ) : (
                          <span style={{ fontSize: '11px', color: '#9ca3af' }}>Admin only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#6b7280' }}>
                Showing {complaints.length} of {pagination.total} complaints
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
                  disabled={pagination.page === 1}
                  style={{ padding: '6px 14px', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', background: '#fff', fontSize: '13px' }}
                >← Prev</button>
                <span style={{ padding: '6px 14px', background: '#6366f1', color: '#fff', borderRadius: '6px', fontSize: '13px' }}>
                  {pagination.page} / {pagination.pages}
                </span>
                <button
                  onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  style={{ padding: '6px 14px', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', background: '#fff', fontSize: '13px' }}
                >Next →</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Dashboard;
