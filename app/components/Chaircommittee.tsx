import React, { useState } from "react";
 
interface CommitteeMember {
  name: string;
  title?: string;
  role?: string;
  affiliation: string;
}

interface Committee {
  id: string;
  title: string;
  icon: string;
  gradient: string;
  members: CommitteeMember[];
}

const Chaircommittee: React.FC = () => {
  const [activeCommittee, setActiveCommittee] = useState<string>("organizing");

  // Leadership
  const leadership: CommitteeMember[] = [
    {
      name: "Pr. CHAKER Yassine",
      role: "Seminar Chair",
      affiliation: "Tissemsilt University",
    },
  ];

  return (
    <section className="committee-section">
      <div className="committee-container">
        {/* Header */}
        <div className="committee-header">
          <div className="header-badge">
            <span className="badge-icon">🎓</span>
            <h2 className="badge-text">Conference Chair </h2>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="leadership-section">
          <div className="leadership-grid">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="leader-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="leader-avatar">
                  <span className="avatar-icon">👤</span>
                </div>
                <div className="leader-info">
                  <div className="leader-role">{leader.role}</div>
                  <h3 className="leader-name">{leader.name}</h3>
                  {leader.title && (
                    <p className="leader-title">{leader.title}</p>
                  )}
                  <p className="leader-affiliation">{leader.affiliation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chaircommittee;
