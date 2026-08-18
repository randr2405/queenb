import React, { useState, useEffect } from 'react';
import { db } from './firebaseConfig';
import { 
  collection, 
  query, 
  orderBy, 
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  addDoc,
  Timestamp
} from 'firebase/firestore';
import './Admindashboard.css';

const timeSlots = [
  '04:00 AM', '04:30 AM', '05:00 AM', '05:30 AM',
  '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM',
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM'
];

// Returns true if the given date string (YYYY-MM-DD) is strictly before today
const isPast = (dateValue) => {
  if (!dateValue) return false;
  const dateStr = dateValue.toDate
    ? dateValue.toDate().toISOString().split('T')[0]
    : String(dateValue).split('T')[0].split(' ')[0];
  const today = new Date().toISOString().split('T')[0];
  return dateStr < today;
};

// Extract a YYYY-MM-DD string from a booking's date fields
const getBookingDateStr = (booking) => {
  if (booking.date) return booking.date;
  if (booking.bookingDateTime) return booking.bookingDateTime.split(' ')[0];
  return null;
};

// Shared styles for past items
const pastCardStyle = {
  opacity: 0.55,
  filter: 'grayscale(40%)',
  position: 'relative',
};

const pastOverlayBadge = {
  position: 'absolute',
  top: '1rem',
  right: '1rem',
  background: 'linear-gradient(135deg, #888, #555)',
  color: 'white',
  padding: '0.3rem 0.9rem',
  borderRadius: '50px',
  fontSize: '0.75rem',
  fontWeight: '700',
  letterSpacing: '1px',
  textTransform: 'uppercase',
  zIndex: 1,
};

const pastTitleStyle = {
  textDecoration: 'line-through',
  textDecorationColor: 'rgba(0,0,0,0.4)',
  textDecorationThickness: '2px',
};

const pastInlineBadge = {
  padding: '0.3rem 0.8rem',
  borderRadius: '50px',
  fontSize: '0.75rem',
  fontWeight: '700',
  background: 'linear-gradient(135deg, #888, #555)',
  color: 'white',
  letterSpacing: '0.5px',
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Block date form state
  const [blockDate, setBlockDate] = useState('');
  const [blockReason, setBlockReason] = useState('');
  const [blockPaymentNotes, setBlockPaymentNotes] = useState('');
  const [blockPaymentStatus, setBlockPaymentStatus] = useState('unpaid');
  const [blockWholeDay, setBlockWholeDay] = useState(true);
  const [selectedBlockSlots, setSelectedBlockSlots] = useState([]);
  const [blockLoading, setBlockLoading] = useState(false);

  // Edit block state
  const [editingId, setEditingId] = useState(null);
  const [editDate, setEditDate] = useState('');
  const [editReason, setEditReason] = useState('');
  const [editPaymentNotes, setEditPaymentNotes] = useState('');
  const [editPaymentStatus, setEditPaymentStatus] = useState('unpaid');
  const [editWholeDay, setEditWholeDay] = useState(true);
  const [editSlots, setEditSlots] = useState([]);
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    fetchBookings();
    fetchBlockedDates();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const bookingsRef = collection(db, 'bookings');
      const q = query(bookingsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const bookingsData = [];
      querySnapshot.forEach((doc) => {
        bookingsData.push({ id: doc.id, ...doc.data() });
      });
      setBookings(bookingsData);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      alert('Error loading bookings');
    } finally {
      setLoading(false);
    }
  };

  const fetchBlockedDates = async () => {
    try {
      const blockedRef = collection(db, 'blockedDates');
      const q = query(blockedRef, orderBy('date', 'asc'));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setBlockedDates(data);
    } catch (error) {
      console.error('Error fetching blocked dates:', error);
    }
  };

  const handleBlockDate = async () => {
    if (!blockDate) { alert('Please select a date to block.'); return; }
    if (!blockWholeDay && selectedBlockSlots.length === 0) { alert('Please select at least one time slot to block.'); return; }
    setBlockLoading(true);
    try {
      const payload = {
        date: blockDate,
        reason: blockReason || 'Unavailable',
        paymentNotes: blockPaymentNotes || '',
        paymentStatus: blockPaymentStatus,
        wholeDay: blockWholeDay,
        slots: blockWholeDay ? timeSlots : selectedBlockSlots,
        createdAt: Timestamp.now()
      };
      await addDoc(collection(db, 'blockedDates'), payload);
      alert(`✅ ${blockWholeDay ? 'Full day' : 'Selected slots'} blocked for ${blockDate}.`);
      setBlockDate('');
      setBlockReason('');
      setBlockPaymentNotes('');
      setBlockPaymentStatus('unpaid');
      setBlockWholeDay(true);
      setSelectedBlockSlots([]);
      fetchBlockedDates();
    } catch (error) {
      console.error('Error blocking date:', error);
      alert('❌ Error blocking date: ' + error.message);
    } finally {
      setBlockLoading(false);
    }
  };

  const handleRemoveBlock = async (id, date) => {
    if (!window.confirm(`Remove block on ${date}?`)) return;
    try {
      await deleteDoc(doc(db, 'blockedDates', id));
      alert('✅ Block removed successfully!');
      fetchBlockedDates();
    } catch (error) {
      console.error('Error removing block:', error);
      alert('❌ Error removing block: ' + error.message);
    }
  };

  const toggleSlot = (slot) => {
    setSelectedBlockSlots(prev =>
      prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]
    );
  };

  const handleStartEdit = (block) => {
    setEditingId(block.id);
    setEditDate(block.date);
    setEditReason(block.reason || '');
    setEditPaymentNotes(block.paymentNotes || '');
    setEditPaymentStatus(block.paymentStatus || 'unpaid');
    setEditWholeDay(block.wholeDay);
    setEditSlots(block.wholeDay ? [] : (block.slots || []));
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditDate('');
    setEditReason('');
    setEditPaymentNotes('');
    setEditPaymentStatus('unpaid');
    setEditWholeDay(true);
    setEditSlots([]);
  };

  const handleSaveEdit = async (id) => {
    if (!editDate) { alert('Please select a date.'); return; }
    if (!editWholeDay && editSlots.length === 0) { alert('Please select at least one time slot.'); return; }
    setEditLoading(true);
    try {
      const payload = {
        date: editDate,
        reason: editReason || 'Unavailable',
        paymentNotes: editPaymentNotes || '',
        paymentStatus: editPaymentStatus,
        wholeDay: editWholeDay,
        slots: editWholeDay ? timeSlots : editSlots,
      };
      await updateDoc(doc(db, 'blockedDates', id), payload);
      alert('✅ Block updated successfully!');
      handleCancelEdit();
      fetchBlockedDates();
    } catch (error) {
      console.error('Error updating block:', error);
      alert('❌ Error updating block: ' + error.message);
    } finally {
      setEditLoading(false);
    }
  };

  const toggleEditSlot = (slot) => {
    setEditSlots(prev =>
      prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]
    );
  };

  const markAsPaid = async (bookingId) => {
    if (!window.confirm('Mark this booking as paid?')) return;
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, { depositPaid: true, paymentStatus: 'paid' });
      setBookings(prev => prev.map(b =>
        b.id === bookingId ? { ...b, depositPaid: true, paymentStatus: 'paid' } : b
      ));
      alert('✅ Booking marked as paid!');
    } catch (error) {
      alert('❌ Error updating booking: ' + error.message);
    }
  };

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking? This will free up the time slot.')) return;
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, { status: 'cancelled' });
      setBookings(prev => prev.map(b =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));
      alert('✅ Booking cancelled successfully!');
    } catch (error) {
      alert('❌ Error cancelling booking: ' + error.message);
    }
  };

  const deleteBooking = async (bookingId) => {
    if (!window.confirm('⚠️ Delete this booking permanently? This cannot be undone.')) return;
    try {
      await deleteDoc(doc(db, 'bookings', bookingId));
      setBookings(prev => prev.filter(b => b.id !== bookingId));
      alert('✅ Booking deleted!');
    } catch (error) {
      alert('❌ Error deleting booking: ' + error.message);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'pending' && booking.depositPaid) return false;
    if (filter === 'paid' && !booking.depositPaid) return false;
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        booking.clientInfo?.brideName?.toLowerCase().includes(search) ||
        booking.clientInfo?.brideSurname?.toLowerCase().includes(search) ||
        booking.clientInfo?.email?.toLowerCase().includes(search) ||
        booking.clientInfo?.cellNumber?.includes(search) ||
        booking.id.toLowerCase().includes(search)
      );
    }
    return true;
  });

  const totalRevenue = bookings
    .filter(b => b.depositPaid && b.status === 'confirmed')
    .reduce((sum, b) => sum + (b.price || 0), 0);

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>📅 Queen B Admin</h1>
        <button onClick={() => { fetchBookings(); fetchBlockedDates(); }} className="refresh-btn">
          🔄 Refresh
        </button>
      </header>

      {/* Tab Navigation */}
      <div className="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          📋 Bookings
        </button>
        <button
          className={`tab-btn ${activeTab === 'block' ? 'active' : ''}`}
          onClick={() => setActiveTab('block')}
        >
          🚫 Block Dates
        </button>
      </div>

      {/* ── BOOKINGS TAB ── */}
      {activeTab === 'bookings' && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Bookings</h3>
              <p className="stat-number">{bookings.filter(b => b.status === 'confirmed').length}</p>
            </div>
            <div className="stat-card">
              <h3>Pending Payment</h3>
              <p className="stat-number">{bookings.filter(b => !b.depositPaid && b.status === 'confirmed').length}</p>
            </div>
            <div className="stat-card">
              <h3>Paid Bookings</h3>
              <p className="stat-number">{bookings.filter(b => b.depositPaid && b.status === 'confirmed').length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p className="stat-number">R{totalRevenue.toFixed(2)}</p>
            </div>
          </div>

          <div className="filters-bar">
            <input
              type="text"
              placeholder="Search by name, email, phone, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="filter-buttons">
              <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
              <button className={filter === 'pending' ? 'active' : ''} onClick={() => setFilter('pending')}>Pending Payment</button>
              <button className={filter === 'paid' ? 'active' : ''} onClick={() => setFilter('paid')}>Paid</button>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading bookings...</div>
          ) : (
            <div className="bookings-list">
              {filteredBookings.length === 0 ? (
                <p className="no-bookings">No bookings found</p>
              ) : (
                filteredBookings.map(booking => {
                  const bookingPast = isPast(getBookingDateStr(booking));
                  return (
                    <div
                      key={booking.id}
                      className={`booking-card ${booking.status}`}
                      style={bookingPast ? pastCardStyle : {}}
                    >
                      {/* Past overlay badge */}
                      {bookingPast && <span style={pastOverlayBadge}>✓ Done</span>}

                      <div className="booking-header">
                        <div>
                          <h3 style={bookingPast ? pastTitleStyle : {}}>
                            {booking.clientInfo?.brideName} {booking.clientInfo?.brideSurname}
                          </h3>
                          <p className="booking-id">ID: {booking.id}</p>
                        </div>
                        <div className="booking-status">
                          {booking.depositPaid ? (
                            <span className="badge paid">✓ Paid</span>
                          ) : (
                            <span className="badge pending">⏳ Pending</span>
                          )}
                          {booking.status === 'cancelled' && (
                            <span className="badge cancelled">✗ Cancelled</span>
                          )}
                        </div>
                      </div>

                      <div className="booking-details">
                        <div className="detail-row"><strong>Package:</strong> {booking.packageName}</div>
                        <div className="detail-row"><strong>Date & Time:</strong> {booking.bookingDateTime || `${booking.date} at ${booking.time}`}</div>
                        <div className="detail-row"><strong>Price:</strong> R{booking.price?.toFixed(2)}</div>
                        <div className="detail-row"><strong>Deposit:</strong> R{booking.depositAmount?.toFixed(2)}</div>
                        <div className="detail-row"><strong>Email:</strong> {booking.clientInfo?.email}</div>
                        <div className="detail-row"><strong>Phone:</strong> {booking.clientInfo?.cellNumber}</div>
                        <div className="detail-row"><strong>Wedding Venue:</strong> {booking.clientInfo?.weddingVenue}</div>
                        <div className="detail-row"><strong>Service Location:</strong> {booking.clientInfo?.locationForService}</div>
                        <div className="detail-row"><strong>Booked On:</strong> {formatDate(booking.createdAt)}</div>
                      </div>

                      <div className="booking-actions">
                        {!booking.depositPaid && booking.status === 'confirmed' && (
                          <button onClick={() => markAsPaid(booking.id)} className="btn-paid">✓ Mark as Paid</button>
                        )}
                        {booking.status === 'confirmed' && (
                          <button onClick={() => cancelBooking(booking.id)} className="btn-cancel">✗ Cancel Booking</button>
                        )}
                        <button onClick={() => deleteBooking(booking.id)} className="btn-delete">🗑️ Delete</button>
                      </div>

                      <details className="more-details">
                        <summary>View All Details</summary>
                        <div className="all-details">
                          <h4>Complete Client Information:</h4>
                          <div className="detail-grid">
                            {[
                              ['Bride Name', booking.clientInfo?.brideName],
                              ['Bride Surname', booking.clientInfo?.brideSurname],
                              ['Email', booking.clientInfo?.email],
                              ['Cell Number', booking.clientInfo?.cellNumber],
                              ['Alternate Number', booking.clientInfo?.alternateNumber],
                              ['Emergency Contact Name', booking.clientInfo?.emergencyName],
                              ['Emergency Contact Number', booking.clientInfo?.emergencyCell],
                              ['Wedding Date', booking.clientInfo?.weddingDate],
                              ['Wedding Time', booking.clientInfo?.weddingTime],
                              ['Makeup Start Time', booking.clientInfo?.makeupStartTime],
                              ['Wedding Venue', booking.clientInfo?.weddingVenue],
                              ['Service Location', booking.clientInfo?.locationForService],
                              ['Social Media', booking.clientInfo?.socials],
                              ['Signature', booking.clientInfo?.signature],
                            ].map(([label, value]) => (
                              <div className="detail-item" key={label}>
                                <strong>{label}:</strong>
                                <span>{value || 'N/A'}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </details>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ── BLOCKED DATES ON BOOKINGS TAB ── */}
          <div style={{ marginTop: '3rem' }}>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: 'var(--deep-mauve)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              🚫 Blocked Dates
            </h2>
            {blockedDates.length === 0 ? (
              <p className="no-bookings">No dates currently blocked.</p>
            ) : (
              <div className="bookings-list">
                {blockedDates.map(block => {
                  const blockPast = isPast(block.date);
                  return (
                    <div
                      key={block.id}
                      className="booking-card"
                      style={{ borderLeftColor: '#9c27b0', ...(blockPast ? pastCardStyle : {}) }}
                    >
                      {blockPast && <span style={pastOverlayBadge}>✓ Done</span>}

                      <div className="booking-header">
                        <div>
                          <h3 style={{ fontFamily: "'Cinzel', serif", color: 'var(--deep-mauve)', ...(blockPast ? pastTitleStyle : {}) }}>
                            📅 {block.date}
                          </h3>
                          <p className="booking-id">📌 {block.reason || 'Unavailable'}</p>
                        </div>
                        <div className="booking-status">
                          <span
                            className="badge"
                            style={{
                              background: block.wholeDay
                                ? 'linear-gradient(135deg, #9c27b0, #7b1fa2)'
                                : 'linear-gradient(135deg, #ff9800, #f57c00)',
                              color: 'white'
                            }}
                          >
                            {block.wholeDay ? 'Full Day' : `${block.slots?.length} Slot${block.slots?.length !== 1 ? 's' : ''}`}
                          </span>
                          {block.paymentStatus && block.paymentStatus !== 'unpaid' && (
                            <span className={`payment-status-badge ${block.paymentStatus}`}>
                              {block.paymentStatus === 'deposit_paid' && '💛 Deposit Paid'}
                              {block.paymentStatus === 'fully_paid' && '💚 Fully Paid'}
                              {block.paymentStatus === 'outstanding' && '🔴 Outstanding'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="booking-details">
                        <div className="detail-row">
                          <strong>Type:</strong> {block.wholeDay ? 'Full Day Block' : 'Partial Day Block'}
                        </div>
                        {!block.wholeDay && block.slots && (
                          <div className="detail-row">
                            <strong>Blocked Slots:</strong> {block.slots.join(', ')}
                          </div>
                        )}
                        {block.paymentNotes && (
                          <div className="detail-row">
                            <strong>Payment Notes:</strong> {block.paymentNotes}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* ── BLOCK DATES TAB ── */}
      {activeTab === 'block' && (
        <div className="block-dates-section">

          {/* Block Form */}
          <div className="block-form-card">
            <h2>🚫 Block a Date</h2>
            <p className="block-description">
              Block dates to prevent clients from booking. Use this for days off, holidays, or dates already committed offline.
            </p>

            <div className="block-form-grid">
              <div className="block-field">
                <label>Date to Block *</label>
                <input
                  type="date"
                  value={blockDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBlockDate(e.target.value)}
                  className="block-input"
                />
              </div>
              <div className="block-field">
                <label>Reason (optional)</label>
                <input
                  type="text"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  placeholder="e.g. Day off, Holiday, Offline booking - Priya Naidoo"
                  className="block-input"
                />
              </div>
              <div className="block-field">
                <label>Payment Status</label>
                <select
                  value={blockPaymentStatus}
                  onChange={(e) => setBlockPaymentStatus(e.target.value)}
                  className="block-input"
                >
                  <option value="unpaid">Unpaid / N/A</option>
                  <option value="deposit_paid">Deposit Paid</option>
                  <option value="fully_paid">Fully Paid</option>
                  <option value="outstanding">Outstanding Balance</option>
                </select>
              </div>
              <div className="block-field">
                <label>Payment Notes</label>
                <input
                  type="text"
                  value={blockPaymentNotes}
                  onChange={(e) => setBlockPaymentNotes(e.target.value)}
                  placeholder="e.g. Cash R1500 received, EFT pending, balance due on day"
                  className="block-input"
                />
              </div>
            </div>

            <div className="block-toggle">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={blockWholeDay}
                  onChange={(e) => {
                    setBlockWholeDay(e.target.checked);
                    setSelectedBlockSlots([]);
                  }}
                  className="toggle-checkbox"
                />
                <span className="toggle-text">Block entire day</span>
              </label>
            </div>

            {!blockWholeDay && (
              <div className="slot-picker">
                <p className="slot-picker-label">Select specific time slots to block:</p>
                <div className="slot-grid">
                  {timeSlots.map(slot => (
                    <button
                      key={slot}
                      className={`slot-toggle-btn ${selectedBlockSlots.includes(slot) ? 'selected' : ''}`}
                      onClick={() => toggleSlot(slot)}
                      type="button"
                    >
                      {selectedBlockSlots.includes(slot) ? '🚫' : '🕐'} {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              className="block-submit-btn"
              onClick={handleBlockDate}
              disabled={blockLoading}
            >
              {blockLoading ? 'Blocking...' : '🚫 Block This Date'}
            </button>
          </div>

          {/* Current Blocked Dates */}
          <div className="blocked-list-card">
            <h2>📋 Currently Blocked Dates</h2>

            {blockedDates.length === 0 ? (
              <p className="no-blocked">No dates are currently blocked.</p>
            ) : (
              <div className="blocked-dates-list">
                {blockedDates.map(block => {
                  const blockPast = isPast(block.date);
                  return (
                    <div
                      key={block.id}
                      className={`blocked-date-item ${editingId === block.id ? 'editing' : ''}`}
                      style={blockPast && editingId !== block.id ? { opacity: 0.55, filter: 'grayscale(40%)' } : {}}
                    >
                      {/* ── VIEW MODE ── */}
                      {editingId !== block.id ? (
                        <>
                          <div className="blocked-date-info">
                            <div className="blocked-date-main">
                              <span className="blocked-date-label" style={blockPast ? pastTitleStyle : {}}>
                                📅 {block.date}
                              </span>
                              <span className={`blocked-type-badge ${block.wholeDay ? 'whole-day' : 'partial'}`}>
                                {block.wholeDay ? 'Full Day' : `${block.slots?.length} slot${block.slots?.length !== 1 ? 's' : ''}`}
                              </span>
                              {blockPast && (
                                <span style={pastInlineBadge}>✓ Done</span>
                              )}
                              {block.paymentStatus && block.paymentStatus !== 'unpaid' && (
                                <span className={`payment-status-badge ${block.paymentStatus}`}>
                                  {block.paymentStatus === 'deposit_paid' && '💛 Deposit Paid'}
                                  {block.paymentStatus === 'fully_paid' && '💚 Fully Paid'}
                                  {block.paymentStatus === 'outstanding' && '🔴 Outstanding'}
                                </span>
                              )}
                            </div>
                            <p className="blocked-reason">📌 {block.reason || 'Unavailable'}</p>
                            {block.paymentNotes && (
                              <p className="blocked-payment-notes">💳 {block.paymentNotes}</p>
                            )}
                            {!block.wholeDay && block.slots && (
                              <p className="blocked-slots-list">🕐 Slots: {block.slots.join(', ')}</p>
                            )}
                          </div>
                          <div className="block-item-actions">
                            <button className="edit-block-btn" onClick={() => handleStartEdit(block)}>
                              ✏️ Edit
                            </button>
                            <button className="remove-block-btn" onClick={() => handleRemoveBlock(block.id, block.date)}>
                              ✕ Remove
                            </button>
                          </div>
                        </>
                      ) : (
                        /* ── EDIT MODE ── */
                        <div className="edit-block-form">
                          <h4 className="edit-block-title">✏️ Editing Block</h4>

                          <div className="block-form-grid">
                            <div className="block-field">
                              <label>Date *</label>
                              <input
                                type="date"
                                value={editDate}
                                onChange={(e) => setEditDate(e.target.value)}
                                className="block-input"
                              />
                            </div>
                            <div className="block-field">
                              <label>Reason</label>
                              <input
                                type="text"
                                value={editReason}
                                onChange={(e) => setEditReason(e.target.value)}
                                placeholder="e.g. Day off, Holiday, Offline booking"
                                className="block-input"
                              />
                            </div>
                            <div className="block-field">
                              <label>Payment Status</label>
                              <select
                                value={editPaymentStatus}
                                onChange={(e) => setEditPaymentStatus(e.target.value)}
                                className="block-input"
                              >
                                <option value="unpaid">Unpaid / N/A</option>
                                <option value="deposit_paid">Deposit Paid</option>
                                <option value="fully_paid">Fully Paid</option>
                                <option value="outstanding">Outstanding Balance</option>
                              </select>
                            </div>
                            <div className="block-field">
                              <label>Payment Notes</label>
                              <input
                                type="text"
                                value={editPaymentNotes}
                                onChange={(e) => setEditPaymentNotes(e.target.value)}
                                placeholder="e.g. Cash R1500 received, balance due on day"
                                className="block-input"
                              />
                            </div>
                          </div>

                          <div className="block-toggle">
                            <label className="toggle-label">
                              <input
                                type="checkbox"
                                checked={editWholeDay}
                                onChange={(e) => {
                                  setEditWholeDay(e.target.checked);
                                  setEditSlots([]);
                                }}
                                className="toggle-checkbox"
                              />
                              <span className="toggle-text">Block entire day</span>
                            </label>
                          </div>

                          {!editWholeDay && (
                            <div className="slot-picker">
                              <p className="slot-picker-label">Select specific time slots to block:</p>
                              <div className="slot-grid">
                                {timeSlots.map(slot => (
                                  <button
                                    key={slot}
                                    className={`slot-toggle-btn ${editSlots.includes(slot) ? 'selected' : ''}`}
                                    onClick={() => toggleEditSlot(slot)}
                                    type="button"
                                  >
                                    {editSlots.includes(slot) ? '🚫' : '🕐'} {slot}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="edit-block-actions">
                            <button
                              className="save-edit-btn"
                              onClick={() => handleSaveEdit(block.id)}
                              disabled={editLoading}
                            >
                              {editLoading ? 'Saving...' : '💾 Save Changes'}
                            </button>
                            <button className="cancel-edit-btn" onClick={handleCancelEdit}>
                              ✕ Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
