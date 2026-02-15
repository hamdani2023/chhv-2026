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

const Scientificcommittee: React.FC = () => {
  const [activeCommittee, setActiveCommittee] = useState<string>("scientific");

   

  // Committees
  const committees: Committee[] = [
    {
      id: "scientific",
      title: "Scientific Committee",
      icon: "🔬",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      members: [
        {
          name: "Pr. BELHOCIN M",
          role: "President",
          affiliation: "Univ. Tissemsilt",
        },
        { name: "Pr. BIDAOUI M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BOUCHATA A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. CHEMRAK M A", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. LOUCIF M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. KAAS S", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. TAIBI M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. HAID S", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. AISSAT M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. ASLI B", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. ESSEBTI D", affiliation: "Univ. Sfax, Tunisia" },
        { name: "Pr. OUSLATI A", affiliation: "Univ. Sfax, Tunisia" },
        { name: "Pr. BOUCHAREF M", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BOUHEKKA A", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. FETHALLAH D", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. DJOUDI L", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BESSAHRAOUI F", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BELALIA S", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. MERABET M", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. ZEBBAR D", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. KAHIL Y", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. DAHOU M", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. BERDAA H", affiliation: "Univ. Tissemsilt" },
        { name: "Dr. MOKHTAR D", affiliation: "Univ. Tissemsilt" },
        { name: "Pr. BELARBI H", affiliation: "Univ. Tiaret" },
        { name: "Pr. BENABDELLAH A", affiliation: "Univ. Tiaret" },
        { name: "Dr. AMMARI A", affiliation: "Univ. Tiaret" },
        { name: "Pr. CHOUGUI A", affiliation: "Univ. Tiaret" },
        { name: "Dr. FETOUHI B", affiliation: "Univ. Tiaret" },
        { name: "Pr. HADJI D", affiliation: "Univ. Saida" },
        { name: "Dr. Fayçal DERGAL", affiliation: "CRAPC" },
        { name: "Dr. Mohamed KEBIR", affiliation: "CRAPC" },
        { name: "Dr. ZEFFOUNI Z", affiliation: "Univ. Blida 1" },
        { name: "Dr. DOUBA H", affiliation: "Univ. Khmis Meliana" },
        { name: "Dr. ZAITER K", affiliation: "Univ. Relizane" },
        { name: "Dr. MOKHTAR A", affiliation: "Univ. Relizane" },
        { name: "Dr. ABDELKARIM S", affiliation: "Univ. Oran" },
        { name: "Dr. Benzekri Benallou M", affiliation: "Univ. Mostaganem" },
        { name: "Pr. MEDJAHDI M", affiliation: "Univ. Sidi Bel Abbes" },
        { name: "Pr. AYDI A", affiliation: "Univ. Sfax, Tunisia" },
        { name: "Dr. CHKOUNDALI S", affiliation: "Univ. Sfax, Tunisia" },
        { name: "Pr. BEN RHAIEM A", affiliation: "Univ. Sfax, Tunisia" },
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
            <h2 className="badge-text">Scientific Review Committee</h2>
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

export default Scientificcommittee;








