import React from "react";

interface DateEvent {
  event: string;
  date: string;
  icon: string;
  description?: string;
  status?: "upcoming" | "active" | "past";
}

const ImportantDates: React.FC = () => {
  const dateEvents: DateEvent[] = [
    {
      event: "Submission Deadline",
      date: "April 15, 2026",
      icon: "📅",
      description: "Last day to submit your abstract",
      status: "upcoming",
    },
    {
      event: "Notification of Acceptance",
      date: "May 15, 2026",
      icon: "✉️",
      description: "Authors will be notified of acceptance",
      status: "upcoming",
    },
    {
      event: "Conference Date",
      date: "June 7, 2026",
      icon: "🎯",
      description: "GCGH 2026 Seminar Day",
      status: "upcoming",
    },
  ];

  const getStatusClass = (status?: string) => {
    switch (status) {
      case "active":
        return "status-active";
      case "past":
        return "status-past";
      default:
        return "status-upcoming";
    }
  };

  const getDaysRemaining = (dateString: string): number => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <section className="important-dates-section">
      <div className="dates-container">
        {/* Header */}
        <div className="dates-header">
          <div className="header-content">
            <span className="header-icon">🗓️</span>
            <h1 className="dates-title">Important Dates</h1>
          </div>
          <p className="dates-subtitle">
            Mark your calendar for these key milestones
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-wrapper">
          <div className="timeline-line"></div>

          {dateEvents.map((event, index) => {
            const daysRemaining = getDaysRemaining(event.date);

            return (
              <div
                key={index}
                className={`timeline-item ${getStatusClass(event.status)}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="timeline-dot">
                  <span className="dot-icon">{event.icon}</span>
                  <div className="dot-pulse"></div>
                </div>

                {/* Timeline Content */}
                <div className="timeline-content">
                  <div className="event-badge">
                    {daysRemaining > 0 ? (
                      <span className="badge-countdown">
                        {daysRemaining} days remaining
                      </span>
                    ) : daysRemaining === 0 ? (
                      <span className="badge-today">Today</span>
                    ) : (
                      <span className="badge-past">Past</span>
                    )}
                  </div>

                  <h3 className="event-title">{event.event}</h3>

                  <div className="event-date">
                    <span className="date-icon">📍</span>
                    <span className="date-text">{event.date}</span>
                  </div>

                  {event.description && (
                    <p className="event-description">{event.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Calendar Card */}
        <div className="calendar-card">
          <div className="calendar-header">
            <span className="calendar-icon">📆</span>
            <h2>Quick Reference</h2>
          </div>

          <div className="calendar-grid">
            {dateEvents.map((event, index) => (
              <div key={index} className="calendar-item">
                <div className="calendar-date">
                  <span className="month">
                    {new Date(event.date).toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </span>
                  <span className="day">{new Date(event.date).getDate()}</span>
                  <span className="year">
                    {new Date(event.date).getFullYear()}
                  </span>
                </div>
                <div className="calendar-event-info">
                  <span className="event-icon">{event.icon}</span>
                  <span className="event-name">{event.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add to Calendar Section */}
        <div className="add-to-calendar">
          <h3>Never Miss a Deadline</h3>
          <p>Add these important dates to your calendar</p>
          <div className="calendar-buttons">
            <button className="calendar-btn google-calendar">
              <span className="btn-icon">📅</span>
              Google Calendar
            </button>
            <button className="calendar-btn outlook-calendar">
              <span className="btn-icon">📧</span>
              Outlook
            </button>
            <button className="calendar-btn ical">
              <span className="btn-icon">📲</span>
              iCal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;
