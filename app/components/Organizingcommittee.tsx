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

const Organizingcommittee: React.FC = () => {
  const [activeCommittee, setActiveCommittee] = useState<string>("organizing");

  // Committees
  const committees: Committee[] = [
    {
      id: "organizing",
      title: "Organizing Committee",
      icon: "👥",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      members: [
        {
          name: "Mr. KHERRAB M",
          role: "President",
          affiliation: "Univ. Tissemsilt",
        },
        { name: "Pr. MOKHTARI K.", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. ADIM B", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BOUDERBA B", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. MERGHACHE S", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. HAMDI A", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BOUMIA L", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BENLEKKAM M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. ARDJANE A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. OUABEL H", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. DJIDEL O", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. MERZOUGUI M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. HAMDANI M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BAROUDI B", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. TRARI T", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. SARDOU A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. CHEBBAH K", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. CHEREF O", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. ZEFFANE S", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. MOSTEFAOUI M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. TALEB A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. TIFFOUR I", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BAKHTAOUI N", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. ZAMI F", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BOUKANOUN M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. HABEL H", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. MARICH M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. SAHNOUNE A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. ZEMOUR K", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. LADEG S", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. CHELLALI R", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BENCEUR R", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BENLEFKI A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. TALEB H", affiliation: "Univ. Tissemsilt" },
        { name: "Mr. OUATOUAT A", affiliation: "Univ. Tissemsilt" },
        { name: "Mr. KADOUCH A", affiliation: "Univ. Tissemsilt" },
        { name: "Mr. MAHIA M", affiliation: "Univ. Tissemsilt" },
        { name: "Mr. YZLI G", affiliation: "Univ. Tissemsilt" },
      ],
    },
  ];

  return (
    <section className="committee-section">
      <div className="committee-container">
        {/* Header */}
        <div className="committee-header">
          <div className="header-badge">
            <span className="badge-icon">🎓</span>
            <h2 className="badge-text">Organizing & Coordination Committee</h2>
          </div>
          <h1 className="committee-title">Conference Committee</h1>
           
        </div>

        {/* Committee Content */}
        <div className="committee-content">
          {committees.map(
            (committee) =>
              activeCommittee === committee.id && (
                <div key={committee.id} className="committee-panel">
                  <div
                    className="panel-header"
                    style={{ background: committee.gradient }}
                  >
                    <span className="panel-icon">{committee.icon}</span>
                    <div>
                      <h2 className="panel-title">{committee.title}</h2>
                      <p className="panel-count">
                        {committee.members.length} Members
                      </p>
                    </div>
                  </div>

                  {/* President/Chair */}
                  {committee.members
                    .filter((m) => m.role)
                    .map((member, index) => (
                      <div key={index} className="president-card">
                        <div className="president-badge">Chair</div>
                        <h3 className="president-name">{member.name}</h3>
                        <p className="president-affiliation">
                          {member.affiliation}
                        </p>
                      </div>
                    ))}

                  {/* Members Grid */}
                  <div className="members-grid">
                    {committee.members
                      .filter((m) => !m.role)
                      .map((member, index) => (
                        <div
                          key={index}
                          className="member-card"
                          style={{ animationDelay: `${index * 0.02}s` }}
                        >
                          <div className="member-avatar-small">
                            {member.name.charAt(0)}
                          </div>
                          <div className="member-details">
                            <h4 className="member-name">{member.name}</h4>
                            <p className="member-affiliation">
                              {member.affiliation}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ),
          )}
        </div>
      </div>
    </section>
  );
};

export default Organizingcommittee;
