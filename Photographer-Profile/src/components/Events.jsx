import { useState } from 'react'

function Events() {
  const [events, setEvents] = useState([
    { id: 1, title: 'Wedding Photography', date: '2026-06-15', location: 'New York', status: 'Upcoming' },
    { id: 2, title: 'Corporate Event', date: '2026-05-20', location: 'Los Angeles', status: 'Completed' },
    { id: 3, title: 'Portrait Session', date: '2026-05-10', location: 'Chicago', status: 'Completed' }
  ])

  return (
    <section className="events-section">
      <div className="container">
        <h2 className="section-title">Event Tracking</h2>
        <div className="events-list">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-status">{event.status}</div>
              <div className="event-details">
                <h3>{event.title}</h3>
                <div className="event-info">
                  <span>📅 {event.date}</span>
                  <span>📍 {event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
