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

const HonoraryPresidency: React.FC = () => {
  const [activeCommittee, setActiveCommittee] = useState<string>("organizing");

  // Leadership
  const leadership: CommitteeMember[] = [
    {
      name: "Pr. CHOUCHA Abdelghani",
      role: "Honorary President",
      title: "Rector of Tissemsilt University",
      affiliation: "Ahmed Ben Yahia Elwancharissi",
    },
    {
      name: "Pr. Abdelhalim Zoukel",
      role: "Guest of Honor",
      title: "Director",
      affiliation: "Technical Platforms for Physico-Chemical Analyses (PTAPCs)",
    },
    {
      name: "Dr. BAGHDAD Mohammed",
      role: "Dean",
      affiliation: "Faculty of Sciences and Technology",
    },
     
  ];

  return (
    <section className="committee-section">
      <div className="committee-container">
        {/* Header */}
        <div className="committee-header">
         
          <h1 className="committee-title">Conference Committee</h1>
           
        </div>

        {/* Leadership Section */}
        <div className="leadership-section">
          <h2 className="section-title">
            <span className="title-icon">⭐</span>
            Honorary Chair
          </h2>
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

export default HonoraryPresidency;
