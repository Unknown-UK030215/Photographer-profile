import { useState } from 'react';
import { Link } from 'react-router-dom';

function Booking() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    location: '',
    notes: '',
    paymentMethod: ''
  });

  const packages = [
    { id: 1, name: 'Wedding Photography', price: 5000, description: 'Full day coverage, 500+ edited photos, 2 photographers', features: ['Full day coverage', '500+ edited photos', '2 photographers', 'Online gallery'] },
    { id: 2, name: 'Portrait Session', price: 500, description: '1 hour session, 50 edited photos, 1 location', features: ['1 hour session', '50 edited photos', '1 location', 'Online gallery'] },
    { id: 3, name: 'Corporate Event', price: 2000, description: 'Half day coverage, 300+ edited photos', features: ['Half day coverage', '300+ edited photos', '1 photographer', 'Online gallery'] },
    { id: 4, name: 'Special Event', price: 1000, description: '3 hours coverage, 200+ edited photos', features: ['3 hours coverage', '200+ edited photos', '1 photographer', 'Online gallery'] }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
    setStep(2);
  };

  const handlePaymentSelect = (method) => {
    setFormData(prev => ({ ...prev, paymentMethod: method }));
    setStep(3);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(4);
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedPackage(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      location: '',
      notes: '',
      paymentMethod: ''
    });
  };

  return (
    <section className="booking-section">
      <div className="container">
        <h2 className="section-title">Book a Session</h2>
        
        <div className="booking-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Select Package</div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Fill Details</div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Payment</div>
          <div className={`step ${step >= 4 ? 'active' : ''}`}>4. Confirmation</div>
        </div>

        {step === 1 && (
          <div className="packages-grid">
            {packages.map(pkg => (
              <div key={pkg.id} className="package-card">
                <h3>{pkg.name}</h3>
                <div className="price">₱{pkg.price.toLocaleString()}</div>
                <p>{pkg.description}</p>
                <ul className="features">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <button className="btn btn-primary" onClick={() => handlePackageSelect(pkg)}>
                  Select Package
                </button>
              </div>
            ))}
          </div>
        )}

        {step === 2 && selectedPackage && (
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="selected-package">
              <h3>Selected Package: {selectedPackage.name}</h3>
              <p>Price: ₱{selectedPackage.price.toLocaleString()}</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Event Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group full-width">
                <label>Event Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Venue or Address"
                  required
                />
              </div>
              
              <div className="form-group full-width">
                <label>Additional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requests or details"
                  rows="4"
                />
              </div>
            </div>
            
            <div className="form-buttons">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button type="submit" className="btn btn-primary">Continue to Payment</button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="payment-section">
            <h3>Choose Payment Method</h3>
            <div className="payment-methods">
              <div 
                className={`payment-method ${formData.paymentMethod === 'gcash' ? 'selected' : ''}`}
                onClick={() => handlePaymentSelect('gcash')}
              >
                <div className="payment-icon">📱</div>
                <h4>GCash</h4>
                <p>Pay using GCash e-wallet</p>
              </div>
              
              <div 
                className={`payment-method ${formData.paymentMethod === 'cash' ? 'selected' : ''}`}
                onClick={() => handlePaymentSelect('cash')}
              >
                <div className="payment-icon">💵</div>
                <h4>Cash</h4>
                <p>Pay in cash on event day</p>
              </div>
            </div>
            
            {formData.paymentMethod === 'gcash' && (
              <div className="gcash-details">
                <h4>GCash Payment Details</h4>
                <div className="gcash-info">
                  <p><strong>GCash Number:</strong> +63 917 123 4567</p>
                  <p><strong>Account Name:</strong> John Doe Photography</p>
                  <p><strong>Amount to Pay:</strong> ₱{selectedPackage?.price?.toLocaleString() || 0}</p>
                  <div className="gcash-instructions">
                    <h5>Instructions:</h5>
                    <ol>
                      <li>Open your GCash app</li>
                      <li>Go to "Send Money" → "To Mobile Number"</li>
                      <li>Enter the GCash number above</li>
                      <li>Enter the amount and send</li>
                      <li>Take a screenshot of the confirmation</li>
                      <li>Submit the booking and we will verify your payment</li>
                    </ol>
                  </div>
                </div>
              </div>
            )}
            
            {formData.paymentMethod === 'cash' && (
              <div className="cash-details">
                <h4>Cash Payment Details</h4>
                <p>Full payment will be collected on the event day.</p>
                <p><strong>Amount to Pay:</strong> ₱{selectedPackage?.price?.toLocaleString() || 0}</p>
              </div>
            )}
            
            <div className="form-buttons">
              <button className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
              <button className="btn btn-primary" onClick={() => setStep(4)}>Confirm Booking</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="confirmation-section">
            <div className="confirmation-icon">✅</div>
            <h3>Booking Confirmed!</h3>
            <p>Thank you for your booking! We will contact you shortly.</p>
            
            <div className="booking-summary">
              <h4>Booking Summary</h4>
              <div className="summary-item">
                <span>Package:</span>
                <span>{selectedPackage?.name}</span>
              </div>
              <div className="summary-item">
                <span>Name:</span>
                <span>{formData.name}</span>
              </div>
              <div className="summary-item">
                <span>Email:</span>
                <span>{formData.email}</span>
              </div>
              <div className="summary-item">
                <span>Phone:</span>
                <span>{formData.phone}</span>
              </div>
              <div className="summary-item">
                <span>Date:</span>
                <span>{formData.date}</span>
              </div>
              <div className="summary-item">
                <span>Location:</span>
                <span>{formData.location}</span>
              </div>
              <div className="summary-item">
                <span>Payment Method:</span>
                <span>{formData.paymentMethod === 'gcash' ? 'GCash' : 'Cash'}</span>
              </div>
              <div className="summary-item total">
                <span>Total Amount:</span>
                <span>₱{selectedPackage?.price?.toLocaleString() || 0}</span>
              </div>
            </div>
            
            <div className="confirmation-buttons">
              <Link to="/" className="btn btn-secondary">Go Home</Link>
              <button className="btn btn-primary" onClick={resetBooking}>Book Another</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Booking;
