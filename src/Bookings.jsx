import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from './firebaseConfig';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs,
  Timestamp
} from 'firebase/firestore';
import emailjs from '@emailjs/browser';
import './Bookings.css';

const Bookings = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [customPrice, setCustomPrice] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [contractSigned, setContractSigned] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookedSlots, setBookedSlots] = useState({});
  const [blockedSlots, setBlockedSlots] = useState({});
  const [loading, setLoading] = useState(false);
  
  const [contractData, setContractData] = useState({
    brideName: '',
    brideSurname: '',
    email: '',
    cellNumber: '',
    alternateNumber: '',
    socials: '',
    weddingDate: '',
    weddingVenue: '',
    locationForService: '',
    makeupStartTime: '',
    weddingTime: '',
    emergencyName: '',
    emergencyCell: '',
    signature: ''
  });

  useEffect(() => {
    emailjs.init("R1jD4sGjn_eJYazoA");
  }, []);

  const categories = [
    { id: 'tamil', name: 'Tamil Bridal', icon: '🌸', description: 'Traditional South Indian bridal styling with cultural elegance', image: '🪔' },
    { id: 'hindi', name: 'Hindi Bridal', icon: '🪷', description: 'Traditional North Indian bridal glamour with modern sophistication', image: '💫' },
    { id: 'christian', name: 'Christian Bridal', icon: '💒', description: 'Classic Western bridal elegance for your special day', image: '🤍' },
    { id: 'occasional', name: 'Occasional', icon: '💄', description: 'Perfect styling for any special occasion or event', image: '✨' }
  ];

  const packages = [
    {
      id: 1, categoryId: 'tamil', category: 'Tamil Bridal', name: 'Package One - Wedding Day',
      basePrice: 3000, priceDisplay: 'R3000.00', hasVariablePrice: false,
      services: ['Bridal Hair - All styling products included (pins)', 'Bridal Makeup - Bridal Prep and Lashes', 'Bridal dressing and draping', 'All Pins included', 'MODERN BRIDE (MINIMAL FLOWERS - ONLY A BUN)'],
      image: '🌸'
    },
    {
      id: 2, categoryId: 'tamil', category: 'Tamil Bridal', name: 'Package Two - Wedding Day',
      basePrice: 3500, priceDisplay: 'FROM R3500.00', hasVariablePrice: true,
      services: ['Bridal Hair - All styling products included (pins)', 'Bridal Makeup - Bridal Prep and Lashes', 'Bridal dressing and draping', 'All Pins included', 'MODERN BRIDE (MINIMAL FLOWERS - BUN AND PLAIT)'],
      note: 'NOTE: ALL SOUTH INDIAN QUOTES ARE DESIGNED SPECIFICALLY FOR A CLIENT BASED ON HER BRIDAL HAIR INSPO. THESE ARE ESTIMATED RANGES.',
      image: '💐'
    },
    {
      id: 3, categoryId: 'tamil', category: 'Tamil Bridal', name: 'Package Three - Three Day Wedding Package',
      basePrice: 4500, priceDisplay: 'FROM R4500.00', hasVariablePrice: true,
      services: ['MENDHI NIGHT, NELANGOO AND WEDDING DAY', 'Bridal Hair - All styling products included (pins)', 'Bridal Makeup - Bridal Prep and Lashes', 'Bridal dressing and draping', 'All Pins included', 'Mendhi - FULL GLAM - Hair and Makeup', 'NELANGOO - FULL GLAM - Hair and Makeup'],
      image: '✨'
    },
    {
      id: 4, categoryId: 'hindi', category: 'Hindi Bridal', name: 'Wedding Day Package',
      basePrice: 2500, priceDisplay: 'R2500.00', hasVariablePrice: false,
      services: ['Bridal Hair - All styling products included (pins)', 'Bridal Makeup - Bridal Prep and Lashes', 'Bridal dressing and draping', 'All Pins included'],
      note: 'FREE CALL OUT*', image: '🪷'
    },
    {
      id: 5, categoryId: 'hindi', category: 'Hindi Bridal', name: 'Three Day Wedding Package',
      basePrice: 4000, priceDisplay: 'R4000.00', hasVariablePrice: false,
      services: ['Mendhi, Huldee and Wedding day', 'Bridal Hair - All styling products included (pins)', 'Bridal Makeup - Bridal Prep and Lashes', 'Bridal dressing and draping', 'All Pins included', 'Mendhi - FULL GLAM - Hair and Makeup', 'Huldee - FULL GLAM - Hair and Makeup'],
      note: 'FREE CALL OUT*', image: '🌺'
    },
    {
      id: 6, categoryId: 'christian', category: 'Christian Bridal', name: 'Bridal Package',
      basePrice: 2000, priceDisplay: 'R2000.00', hasVariablePrice: false,
      services: ['Bridal Hair (All styling products included)', 'Bridal Makeup (Bridal Prep, lashes included)', 'Pins and Clips included', 'Bridal dressing and draping'],
      note: 'Travel Costs included*', image: '💒'
    },
    {
      id: 7, categoryId: 'occasional', category: 'Occasional', name: 'Occasional Rates',
      basePrice: 750, priceDisplay: 'R750.00', hasVariablePrice: false,
      services: ['Occasional Hair (Hair clips, Styling products)', 'Occasional Makeup (Lashes included)', 'Dressing and draping may be included upon request'],
      note: 'Free Call out*', image: '💄'
    }
  ];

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

  useEffect(() => {
    fetchBookings();
    fetchBlockedDates();
  }, []);

  const fetchBookings = async () => {
    try {
      const bookingsRef = collection(db, 'bookings');
      const q = query(bookingsRef, where('status', '==', 'confirmed'));
      const querySnapshot = await getDocs(q);
      const slots = {};
      querySnapshot.forEach((doc) => {
        const booking = doc.data();
        const dateKey = booking.date;
        if (!slots[dateKey]) slots[dateKey] = [];
        slots[dateKey].push(booking.time);
      });
      setBookedSlots(slots);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const fetchBlockedDates = async () => {
    try {
      const blockedRef = collection(db, 'blockedDates');
      const querySnapshot = await getDocs(blockedRef);
      const blocked = {};
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        const dateKey = data.date;
        if (!blocked[dateKey]) blocked[dateKey] = [];
        if (data.slots && Array.isArray(data.slots)) {
          blocked[dateKey] = [...blocked[dateKey], ...data.slots];
        }
      });
      setBlockedSlots(blocked);
    } catch (error) {
      console.error('Error fetching blocked dates:', error);
    }
  };

  const sendConfirmationEmail = async (bookingId) => {
    try {
      const templateParams = {
        to_email: contractData.email,
        to_name: `${contractData.brideName} ${contractData.brideSurname}`,
        booking_id: bookingId,
        package_name: selectedPackage.name,
        package_category: selectedPackage.category,
        booking_date: formatDate(selectedDate),
        booking_time: selectedTime,
        total_amount: getFinalPrice().toFixed(2),
        deposit_amount: getDepositAmount(),
        balance_amount: (getFinalPrice() - parseFloat(getDepositAmount())).toFixed(2),
        wedding_date: contractData.weddingDate,
        wedding_venue: contractData.weddingVenue,
        service_location: contractData.locationForService,
        makeup_start_time: contractData.makeupStartTime,
        cell_number: contractData.cellNumber,
        account_holder: 'ND Bullyraj',
        account_number: '62613692575',
        branch_code: '250655',
        bank_name: 'FNB',
        payment_reference: `${contractData.signature} - ${formatDate(selectedDate)}`
      };
      const result = await emailjs.send('service_mqt4wz2', 'template_nhhpa2j', templateParams);
      console.log('Email sent successfully:', result);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  };

  const handleCategorySelect = (category) => { setSelectedCategory(category); setCurrentStep(2); };
  const handlePackageSelect = (pkg) => { setSelectedPackage(pkg); setCustomPrice(''); setCurrentStep(3); };
  const handleDateSelect = (date) => { setSelectedDate(date); setSelectedTime(null); };
  const handleTimeSelect = (time) => { setSelectedTime(time); if (selectedDate) setCurrentStep(4); };
  const handleContractInputChange = (field, value) => { setContractData({ ...contractData, [field]: value }); };

  const handleSignContract = () => {
    const requiredFields = ['brideName', 'brideSurname', 'email', 'cellNumber', 'weddingDate', 'weddingVenue', 'locationForService', 'makeupStartTime', 'weddingTime', 'emergencyName', 'emergencyCell', 'signature'];
    const allFieldsFilled = requiredFields.every(field => contractData[field].trim() !== '');
    if (allFieldsFilled) { setContractSigned(true); setCurrentStep(5); }
    else { alert('Please fill in all required fields before signing the contract.'); }
  };

  const handleCompleteBooking = async () => {
    setLoading(true);
    try {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const dateKey = `${year}-${month}-${day}`;
      
      const bookingData = {
        packageId: selectedPackage.id, packageName: selectedPackage.name, packageCategory: selectedPackage.category,
        price: getFinalPrice(), depositAmount: parseFloat(getDepositAmount()),
        date: dateKey, time: selectedTime, bookingDateTime: formatDate(selectedDate) + ' at ' + selectedTime,
        clientInfo: { ...contractData }, status: 'confirmed', createdAt: Timestamp.now(),
        paymentStatus: 'pending', depositPaid: false
      };
      
      const docRef = await addDoc(collection(db, 'bookings'), bookingData);
      const emailSent = await sendConfirmationEmail(docRef.id);
      
      setBookedSlots(prevSlots => {
        const newSlots = { ...prevSlots };
        if (!newSlots[dateKey]) newSlots[dateKey] = [];
        newSlots[dateKey] = [...newSlots[dateKey], selectedTime];
        return newSlots;
      });
      
      await fetchBookings();
      
      const emailStatus = emailSent 
        ? '\n\n✉️ A confirmation email has been sent to ' + contractData.email 
        : '\n\n⚠️ Booking saved but email notification failed. Please check your email or contact us.';
      
      alert(`✅ Booking Confirmed!\n\nBooking ID: ${docRef.id}${emailStatus}\n\nPlease send proof of payment for R${getDepositAmount()} to:\nqueenbnivz@gmail.com\n\nInclude your booking ID: ${docRef.id} as reference.\n\nYou can now make another booking if needed.`);
      resetBookingForm();
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('❌ Error: There was an error creating your booking. Please try again or contact us directly at queenbnivz@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  const resetBookingForm = () => {
    setCurrentStep(1); setSelectedCategory(null); setSelectedPackage(null);
    setSelectedDate(null); setSelectedTime(null); setContractSigned(false); setCustomPrice('');
    setContractData({ brideName: '', brideSurname: '', email: '', cellNumber: '', alternateNumber: '', socials: '', weddingDate: '', weddingVenue: '', locationForService: '', makeupStartTime: '', weddingTime: '', emergencyName: '', emergencyCell: '', signature: '' });
  };

  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1, 1));

  const getMonthDays = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(new Date(year, month, day));
    return days;
  };

  const goToPreviousMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    if (newMonth >= new Date(2026, 1, 1)) setCurrentMonth(newMonth);
  };

  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    if (newMonth <= new Date(2030, 11, 1)) setCurrentMonth(newMonth);
  };

  const formatDate = (date) => date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  const getDateKey = (date) => {
    if (!date) return null;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getFinalPrice = () => {
    if (selectedPackage.hasVariablePrice && customPrice) return parseFloat(customPrice);
    return selectedPackage.basePrice;
  };

  const getDepositAmount = () => (getFinalPrice() * 0.5).toFixed(2);

  const isDateFullyBooked = (date) => {
    if (!date) return false;
    const dateKey = getDateKey(date);
    const bookedTimes = bookedSlots[dateKey] || [];
    const blockedTimes = blockedSlots[dateKey] || [];
    const allUnavailable = new Set([...bookedTimes, ...blockedTimes]);
    return allUnavailable.size >= timeSlots.length;
  };

  const isDateAdminBlocked = (date) => {
    if (!date) return false;
    const dateKey = getDateKey(date);
    const blockedTimes = blockedSlots[dateKey] || [];
    return blockedTimes.length >= timeSlots.length;
  };

  const isTimeSlotBooked = (date, time) => {
    if (!date) return false;
    const dateKey = getDateKey(date);
    const bookedTimes = bookedSlots[dateKey] || [];
    const blockedTimes = blockedSlots[dateKey] || [];
    return bookedTimes.includes(time) || blockedTimes.includes(time);
  };

  return (
    <div className="bookings-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <Link to="/"><img src="/Queen B logo.png" alt="Queen B by Nivz" className="logo-image" /></Link>
          </div>
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
          </button>
          <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/portfolio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
            <Link to="/bookings" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>Bookings</Link>
          </div>
        </div>
      </nav>

      <div className="bookings-hero">
        <h1 className="bookings-title">Book Your Perfect Look</h1>
        <p className="bookings-subtitle">Select a package and reserve your special date</p>
      </div>

      <div className="booking-progress">
        {[1,2,3,4,5].map((step, i, arr) => (
          <React.Fragment key={step}>
            <div className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
              <div className="step-number">{step}</div>
              <div className="step-label">
                {['Select Category','Select Package','Choose Date & Time','Sign Contract','Payment'][i]}
              </div>
            </div>
            {i < arr.length - 1 && (
              <div className={`progress-line ${currentStep >= step + 1 ? 'active' : ''}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Category Selection */}
      {currentStep === 1 && (
        <div className="category-section">
          <h2 className="section-heading">Choose Your Style</h2>
          <p className="section-subheading">Select the type of service you're looking for</p>
          <div className="category-grid">
            {categories.map((cat) => (
              <div key={cat.id} className="category-card" onClick={() => handleCategorySelect(cat)}>
                <div className="category-icon-large">{cat.icon}</div>
                <h3 className="category-name">{cat.name}</h3>
                <p className="category-description">{cat.description}</p>
                <div className="category-image">{cat.image}</div>
                <button className="select-category-btn">View Packages</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Package Selection */}
      {currentStep === 2 && selectedCategory && (
        <div className="packages-section">
          <button className="back-btn" onClick={() => setCurrentStep(1)}>← Back to Categories</button>
          <h2 className="section-heading">{selectedCategory.name} Packages</h2>
          <div className="packages-grid">
            {packages.filter(pkg => pkg.categoryId === selectedCategory.id).map((pkg) => (
              <div key={pkg.id} className="package-card" onClick={() => handlePackageSelect(pkg)}>
                <div className="package-icon">{pkg.image}</div>
                <div className="package-category">{pkg.category}</div>
                <h3 className="package-name">{pkg.name}</h3>
                <div className="package-price">{pkg.priceDisplay}</div>
                <ul className="package-services">
                  {pkg.services.map((service, index) => <li key={index}>{service}</li>)}
                </ul>
                {pkg.note && <div className="package-note">{pkg.note}</div>}
                <button className="select-package-btn">Select Package</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Date and Time Selection */}
      {currentStep === 3 && selectedPackage && (
        <div className="datetime-section">
          <button className="back-btn" onClick={() => setCurrentStep(2)}>← Back to Packages</button>
          
          <div className="selected-package-info">
            <h3>Selected: {selectedPackage.name}</h3>
            <p className="price-display">{selectedPackage.priceDisplay}</p>
            {selectedPackage.hasVariablePrice && (
              <div style={{ marginTop: '2rem' }}>
                <label htmlFor="customPrice" style={{ display: 'block', fontSize: '1.1rem', fontWeight: '600', color: 'var(--deep-mauve)', marginBottom: '0.8rem' }}>
                  Enter Final Quoted Price (R):
                </label>
                <input
                  type="number"
                  id="customPrice"
                  value={customPrice}
                  onChange={(e) => setCustomPrice(e.target.value)}
                  placeholder="e.g., 3800"
                  min={selectedPackage.basePrice}
                  style={{ width: '100%', maxWidth: '300px', padding: '1rem', fontSize: '1.2rem', border: '2px solid rgba(212,175,55,0.3)', borderRadius: '12px', textAlign: 'center', boxSizing: 'border-box' }}
                />
                <p style={{ marginTop: '0.8rem', fontSize: '0.9rem', color: 'var(--light-text)', fontStyle: 'italic' }}>
                  Please enter the exact price quoted by Queen B by Nivz
                </p>
              </div>
            )}
          </div>

          <h2 className="section-heading">Select Your Date</h2>

          {/* ── CALENDAR using CSS classes ── */}
          <div className="calendar-wrapper">
            {/* Month Navigation */}
            <div className="month-nav">
              <button className="month-nav-btn" onClick={goToPreviousMonth}>← Prev</button>
              <h3 className="month-title">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h3>
              <button className="month-nav-btn" onClick={goToNextMonth}>Next →</button>
            </div>

            {/* Weekday Headers */}
            <div className="calendar-weekdays">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="weekday-label">{day}</div>
              ))}
            </div>

            {/* Date Grid */}
            <div className="calendar-dates-grid">
              {getMonthDays(currentMonth.getFullYear(), currentMonth.getMonth()).map((date, index) => {
                if (!date) return <div key={`empty-${index}`} className="calendar-empty"></div>;

                const fullyBooked = isDateFullyBooked(date);
                const adminBlocked = isDateAdminBlocked(date);
                const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString();
                const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                const isUnavailable = fullyBooked || isPast;

                return (
                  <div
                    key={index}
                    className={`calendar-day ${isSelected ? 'selected' : ''} ${isUnavailable ? 'fully-booked' : ''}`}
                    onClick={() => !isUnavailable && handleDateSelect(date)}
                    style={{ opacity: isUnavailable ? 0.4 : 1, cursor: isUnavailable ? 'not-allowed' : 'pointer' }}
                  >
                    <div className="day-number">{date.getDate()}</div>
                    {adminBlocked && !isPast && (
                      <div className="day-status-label" style={{ color: '#9c27b0' }}>CLOSED</div>
                    )}
                    {!adminBlocked && fullyBooked && !isPast && (
                      <div className="day-status-label" style={{ color: '#d32f2f' }}>BOOKED</div>
                    )}
                    {isPast && (
                      <div className="day-status-label" style={{ color: '#999' }}>PAST</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div className="time-selection">
              <h2 className="section-heading">Select Your Time</h2>
              <p className="selected-date-display">Date: {formatDate(selectedDate)}</p>
              <div className="time-slots-grid">
                {timeSlots.map((time, index) => {
                  const isBooked = isTimeSlotBooked(selectedDate, time);
                  return (
                    <div
                      key={`${selectedDate?.toISOString()}-${time}-${index}`}
                      className={`time-slot ${selectedTime === time ? 'selected' : ''} ${isBooked ? 'booked' : ''}`}
                      onClick={() => !isBooked && handleTimeSelect(time)}
                      style={{ opacity: isBooked ? 0.4 : 1, cursor: isBooked ? 'not-allowed' : 'pointer' }}
                    >
                      {time}
                      {isBooked && (
                        <div style={{ fontSize: '0.65rem', marginTop: '0.3rem', color: '#d32f2f', fontWeight: '600' }}>
                          UNAVAILABLE
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 4: Contract Signing */}
      {currentStep === 4 && (
        <div className="contract-section">
          <button className="back-btn" onClick={() => setCurrentStep(3)}>← Back to Date Selection</button>
          
          <div className="contract-container">
            <h2 className="section-heading" style={{ textAlign: 'center', marginBottom: '1rem' }}>QUEEN B- BY NIVZ</h2>
            <h3 style={{ textAlign: 'center', fontSize: '1.3rem', color: 'var(--light-text)', marginBottom: '3rem', fontFamily: 'Cormorant Garamond, serif' }}>BRIDAL STYLING- TERMS & CONDITIONS</h3>

            {/* Bridal Info Form */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '20px', marginBottom: '3rem', boxShadow: '0 10px 40px rgba(196,165,176,0.2)', border: '2px solid rgba(212,175,55,0.2)' }}>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: 'var(--deep-mauve)', marginBottom: '2rem', textAlign: 'center' }}>Bridal Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {[
                  { label: 'Bride/Client Name *', field: 'brideName', type: 'text' },
                  { label: 'Bride/Client Surname *', field: 'brideSurname', type: 'text' },
                  { label: 'Email Address *', field: 'email', type: 'email' },
                  { label: 'Cell Number *', field: 'cellNumber', type: 'tel' },
                  { label: 'Alternate Number', field: 'alternateNumber', type: 'tel' },
                  { label: 'Socials (IG/FBK)', field: 'socials', type: 'text', placeholder: '@yourusername' },
                ].map(({ label, field, type, placeholder }) => (
                  <div key={field}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>{label}</label>
                    <input type={type} value={contractData[field]} onChange={(e) => handleContractInputChange(field, e.target.value)} className="contract-input" placeholder={placeholder || ''} />
                  </div>
                ))}
              </div>
            </div>

            {/* Wedding Info Form */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '20px', marginBottom: '3rem', boxShadow: '0 10px 40px rgba(196,165,176,0.2)', border: '2px solid rgba(212,175,55,0.2)' }}>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: 'var(--deep-mauve)', marginBottom: '2rem', textAlign: 'center' }}>Wedding Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {[
                  { label: 'Wedding Date *', field: 'weddingDate', type: 'date' },
                  { label: 'Wedding Venue *', field: 'weddingVenue', type: 'text' },
                  { label: 'Location for Hair and Makeup *', field: 'locationForService', type: 'text' },
                  { label: 'Makeup & Hair Start Time *', field: 'makeupStartTime', type: 'time' },
                  { label: 'Wedding Time *', field: 'weddingTime', type: 'time' },
                  { label: 'Day of Emergency Contact Name *', field: 'emergencyName', type: 'text' },
                  { label: 'Emergency Contact Cell *', field: 'emergencyCell', type: 'tel' },
                ].map(({ label, field, type }) => (
                  <div key={field}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>{label}</label>
                    <input type={type} value={contractData[field]} onChange={(e) => handleContractInputChange(field, e.target.value)} className="contract-input" required />
                  </div>
                ))}
              </div>
            </div>

            {/* Contract Terms */}
            <div className="contract-text">
              <h3>CONTRACT TERMS</h3>
              <h4>ACCESSORIES:</h4>
              <p>All extended and extra accessories must be purchased by client and available upon appointment, unless agreed otherwise between client and myself.</p>
              <h4>BOOKING/DEPOSIT:</h4>
              <p>To secure a date and schedule for makeup and hair services, a signed contract as well as a deposit of R500 (BRIDAL) is mandatory. The balance of payments will be accepted on the day of the wedding upon completing the service rendered.</p>
              <h4>BANKING DETAILS:</h4>
              <p>BANK: FNB</p>
              <p>ACCOUNT HOLDER: ND Bullyraj</p>
              <p>ACCOUNT NUMBER: 62613692575</p>
              <p>BRANCH CODE: 250655</p>
              <h4>CANCELLATION POLICY:</h4>
              <p>Cancellation of appointment must be forwarded in written format via email/whatsapp at least 30 days prior to your reserved date. All deposits will be forfeited when cancelled.</p>
              <h4>CONSULTATION:</h4>
              <p>Pre-wedding consultation may be considered by the bride (The trial will consist of make-up, unless agreed upon otherwise). Trial consultations are R500.00, which will be paid upon completing the trial. The trial fees do not offset any bridal pricing totals, this is an entirely separate cost. The trial will be held at venue stipulated by the client. The trial will consist of a FULL glam (this includes lashes, dressing and draping if requested).</p>
              <h4>DELAYS:</h4>
              <p>A humble request that brides/clients are ready as per stipulated time. If bride/client is running late please inform me in advance.</p>
              <h4>DRESSING AND DRAPING:</h4>
              <p>I will be fully responsible for the dressing and draping of Bride/client unless agreed upon otherwise. All pins and other accessories must be purchased by the client and ready upon dressing.</p>
              <h4>LIABILITY:</h4>
              <p>All brushes, hair and makeup products are kept sanitary. Makeup products used are hypoallergenic. Also, various skin conditions need to be disclosed to stylist before makeup is applied.</p>
              <h4>MAKEUP:</h4>
              <p>Kindly note that all packages include FREE lashes for clients, styling products, equipment etc. In order for make up to be fully oxidized kindly schedule appointment (finish time) approximately more than an hour earlier than expected time to be ready. All makeup needs more than an hour to oxidize and neutralize.</p>
              <h4>PICTURES AND VIDEOGRAPHY:</h4>
              <p>I am allowed to take pictures of client unless agreed upon differently by client. Once client receives professional photography, a kind and humble request to please forward pictures to me via email/watsapp, photo credits and bridal credits will be tagged on my various social media platforms.</p>
              <h4>PRODUCTS/TOUCH UPS:</h4>
              <p>The bride/client are responsible for their own touch up products on the wedding/occasional date including but not limited to: lipstick, lip gloss, powder, blotting paper etc.</p>
              <h4>SERVICE LOCATION AND REQUIREMENTS:</h4>
              <p>Location of services for the day-of-event will be held at discretion of the client however there are certain requirements the makeup artist and stylist needs for accommodation. A "set-up" work area needs to be made available. Ample lighting needs to be prevalent. All counters and tables need to be cleared and sanitized before stylist arrives. Kindly ensure that the area is clean and in workable condition. Stylist needs to have easy access to electrical outlets (Kindly have a spare TWO PIN ADAPOR PLUG AVAILABLE).</p>
              <h4>SETTING/SPACE:</h4>
              <p>Rooms allocated for dressing/styling will only be occupied by STYLIST AND CLIENT ON CHAIR. Kindly note that due to privacy and safety room will not be occupied by more than THREE people at a time.</p>
              <h4>TIMING:</h4>
              <p>The bride will be allotted approximately 45 minutes for makeup and approximately 45 Minutes for hair (AT MINIMUM). I will arrive approximately 15 minutes prior appointment (unless agreed upon otherwise) in order to set up my station.</p>
              <h4>COVID-19 POLICY:</h4>
              <p>DEAR BRIDES KINDLY NOTE THAT DUE TO THE UNCERTAINLY OF COVID 19 (DELTA VARIANT, August 2021), AND UNFORESEEN ADDRESSINGS BY HONOURABLE CYRIL RAMAPOSA, I WILL ACCPET CANCELLATIONS WITH NO NOTICE NEEDED. BRIDES WILL BE GIVEN A FULL REFUNDED VOUCHER TO THE VALUE OF DEPSIT PAID. ALSO, IF I NEED TO CANCEL DUE TO COVID 19, I WILL ISSUE A FULL REFUNDED DEPSIT TO THE BRIDE/CLIENT.</p>
              <div className="contract-agreement" style={{ marginTop: '2rem' }}>
                <p><strong>By signing below, I acknowledge that:</strong></p>
                <ul style={{ listStyle: 'disc', paddingLeft: '2rem', marginTop: '1rem' }}>
                  <li>I have read, understood and agree to all conditions as listed in this agreement</li>
                  <li>I agree to pay the complete balance for my wedding quote upon completion of bridal services</li>
                  <li>I understand and comply with the cancellation policy</li>
                  <li>Any concerns and/or questions regarding this contract have been discussed prior to signing</li>
                  <li><strong>THIS CONTRACT IS NON-NEGOTIABLE PER QUEEN B-By Nivz</strong></li>
                </ul>
              </div>
            </div>

            {/* Signature Box */}
            <div className="signature-box">
              <label htmlFor="signature">Digital Signature (Type your full name) *</label>
              <input
                type="text"
                id="signature"
                value={contractData.signature}
                onChange={(e) => handleContractInputChange('signature', e.target.value)}
                placeholder="Type your full name here"
                className="signature-input"
                required
              />
              <p className="signature-date">Date: {new Date().toLocaleDateString()}</p>
              <button className="sign-btn" onClick={handleSignContract} disabled={!contractData.signature.trim()}>
                Sign &amp; Continue to Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Banking Details */}
      {currentStep === 5 && contractSigned && (
        <div className="payment-section">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Contract Signed Successfully!</h2>
            <p>Thank you, {contractData.signature}. Your booking is almost complete.</p>
          </div>

          <div className="booking-final-summary">
            <h3>Final Booking Details</h3>
            <div className="summary-row"><span>Package:</span><span>{selectedPackage.name}</span></div>
            <div className="summary-row"><span>Date:</span><span>{formatDate(selectedDate)}</span></div>
            <div className="summary-row"><span>Time:</span><span>{selectedTime}</span></div>
            <div className="summary-row total"><span>Total Amount:</span><span>R{getFinalPrice().toFixed(2)}</span></div>
            <div className="summary-row deposit"><span>Deposit Required (50%):</span><span>R{getDepositAmount()}</span></div>
          </div>

          <div className="banking-details">
            <h2 className="section-heading">Banking Details</h2>
            <div className="banking-card">
              <div className="banking-header">
                <div className="bank-icon">🏦</div>
                <h3>FNB BANK</h3>
              </div>
              <div className="banking-info">
                <div className="info-row"><span className="info-label">Account Holder:</span><span className="info-value">ND Bullyraj</span></div>
                <div className="info-row"><span className="info-label">Account Number:</span><span className="info-value">62613692575</span></div>
                <div className="info-row"><span className="info-label">Branch Code:</span><span className="info-value">250655</span></div>
                <div className="info-row"><span className="info-label">Reference:</span><span className="info-value highlighted">{contractData.signature} - {formatDate(selectedDate)}</span></div>
              </div>
              <div className="payment-instructions">
                <h4>Payment Instructions:</h4>
                <ol>
                  <li>Transfer the deposit amount (R{getDepositAmount()}) to the account above</li>
                  <li>Use your name and booking date as the payment reference</li>
                  <li>Send proof of payment to: <strong>queenbnivz@gmail.com</strong></li>
                  <li>You will receive a confirmation email within 24 hours</li>
                </ol>
              </div>
              <div className="payment-note">
                <p>💳 <strong>Important:</strong> Your booking will be confirmed once we receive your deposit payment of R{getDepositAmount()}. The remaining balance of R{(getFinalPrice() - parseFloat(getDepositAmount())).toFixed(2)} will be due on the day of service.</p>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="finish-btn" onClick={handleCompleteBooking} disabled={loading}>
              {loading ? 'Processing...' : 'Complete Booking'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;