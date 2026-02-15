import React, { useState } from "react";

interface Topic {
  id: number;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  highlights: string[];
  keywords: string[];
  subtopics: string[];
}

const Topics: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [hoveredTopic, setHoveredTopic] = useState<number | null>(null);

  const topics: Topic[] = [
    {
      id: 1,
      title: "Green Chemistry and Sustainable Materials",
      icon: "🧪",
      color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      description:
        "Explore innovative approaches to sustainable chemical processes, eco-friendly materials, and green synthesis methodologies that minimize environmental impact.",
      highlights: [
        "Atom Economy",
        "Waste Prevention",
        "Green Solvents",
        "Renewable Feedstocks",
      ],
      keywords: [
        "Green Synthesis",
        "Biodegradable Polymers",
        "Sustainable Catalysis",
        "Bio-based Materials",
      ],
      subtopics: [
        "Green synthesis methodologies and reaction design",
        "Biodegradable polymers and sustainable materials",
        "Sustainable catalysis and catalytic processes",
        "Atom economy and waste minimization strategies",
        "Life cycle assessment of chemical materials",
        "Bio-based chemicals and renewable resources",
      ],
    },
    {
      id: 2,
      title: "Renewable Energies and Green Hydrogen",
      icon: "⚡",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      description:
        "Discover cutting-edge research in renewable energy technologies, green hydrogen production, and sustainable energy storage solutions for a carbon-neutral future.",
      highlights: [
        "H₂ Production",
        "Solar & Wind",
        "Energy Storage",
        "Clean Energy",
      ],
      keywords: [
        "Green Hydrogen",
        "Solar Energy",
        "Fuel Cells",
        "Energy Storage",
      ],
      subtopics: [
        "Green hydrogen production and storage technologies",
        "Solar and wind energy conversion systems",
        "Electrochemical energy conversion processes",
        "Advanced fuel cell technologies and applications",
        "Energy storage solutions and battery systems",
        "Renewable energy integration and smart grids",
      ],
    },
    {
      id: 3,
      title: "Environmental Protection and Clean Technologies",
      icon: "🌍",
      color: "#06b6d4",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
      description:
        "Address critical environmental challenges through innovative clean technologies, pollution control systems, and sustainable environmental management practices.",
      highlights: [
        "Water Treatment",
        "Air Quality",
        "Waste Recycling",
        "Carbon Capture",
      ],
      keywords: [
        "Pollution Control",
        "Water Treatment",
        "Circular Economy",
        "Environmental Remediation",
      ],
      subtopics: [
        "Water and wastewater treatment technologies",
        "Air pollution control and monitoring systems",
        "Solid waste management and recycling processes",
        "Environmental remediation and restoration",
        "Carbon capture, utilization, and storage (CCUS)",
        "Circular economy and industrial ecology",
      ],
    },
    {
      id: 4,
      title: "Modeling, Simulation, and Optimization",
      icon: "📊",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
      description:
        "Leverage advanced computational tools, mathematical modeling, and AI-driven optimization to design and improve sustainable chemical processes.",
      highlights: ["AI & ML", "Process Design", "Optimization", "Digital Twin"],
      keywords: [
        "Process Simulation",
        "Machine Learning",
        "Computational Chemistry",
        "Optimization",
      ],
      subtopics: [
        "Process modeling and simulation tools",
        "Optimization algorithms for green processes",
        "Computational chemistry and molecular design",
        "Machine learning in chemical engineering",
        "Life cycle analysis and sustainability metrics",
        "Process intensification and digital twins",
      ],
    },
  ];

  const handleTopicClick = (id: number) => {
    setSelectedTopic(selectedTopic === id ? null : id);
  };

  return (
    <section className="topics-enhanced-section">
      <div className="topics-enhanced-container">
        {/* Header */}
        <div className="topics-enhanced-header">
          <div className="header-badge-animated">
            <span className="badge-icon-pulse">🎯</span>
            <span className="badge-text-glow">Conference Themes</span>
          </div>
          <h1 className="topics-enhanced-title">
            Research Topics
            <span className="title-decoration"></span>
          </h1>
        </div>

        {/* Topics Grid */}
        <div className="topics-enhanced-grid">
          {topics.map((topic, index) => (
            <div
              key={topic.id}
              className={`topic-enhanced-card ${selectedTopic === topic.id ? "expanded" : ""} ${hoveredTopic === topic.id ? "hovered" : ""}`}
              onClick={() => handleTopicClick(topic.id)}
              onMouseEnter={() => setHoveredTopic(topic.id)}
              onMouseLeave={() => setHoveredTopic(null)}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card Header */}
              <div
                className="topic-enhanced-header"
                style={{ background: topic.gradient }}
              >
                <div className="topic-header-content">
                  <span className="topic-enhanced-icon">{topic.icon}</span>
                  <div className="topic-number-badge">Theme {topic.id}</div>
                </div>
                <div
                  className="topic-glow"
                  style={{ background: topic.gradient }}
                ></div>
              </div>

              {/* Card Body */}
              <div className="topic-enhanced-body">
                <h3 className="topic-enhanced-title">{topic.title}</h3>
                <p className="topic-enhanced-description">
                  {topic.description}
                </p>

                {/* Highlights */}
                <div className="topic-highlights">
                  {topic.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="highlight-badge"
                      style={{
                        borderColor: topic.color,
                        color: topic.color,
                      }}
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Keywords */}
                <div className="topic-keywords-enhanced">
                  {topic.keywords.map((keyword, idx) => (
                    <span
                      key={idx}
                      className="keyword-tag-enhanced"
                      style={
                        {
                          "--keyword-color": topic.color,
                        } as React.CSSProperties
                      }
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                {/* Expand Button */}
                <button
                  className="expand-btn"
                  style={{ background: topic.gradient }}
                >
                  <span className="expand-text">
                    {selectedTopic === topic.id ? "Show Less" : "Explore Topic"}
                  </span>
                  <span className="expand-arrow">
                    {selectedTopic === topic.id ? "↑" : "→"}
                  </span>
                </button>

                {/* Expanded Content */}
                {selectedTopic === topic.id && (
                  <div className="topic-expanded-content">
                    <div className="expanded-header">
                      <span className="expanded-icon">📋</span>
                      <h4 className="expanded-title">Research Areas</h4>
                    </div>
                    <ul className="subtopics-enhanced-list">
                      {topic.subtopics.map((subtopic, idx) => (
                        <li
                          key={idx}
                          className="subtopic-enhanced-item"
                          style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                          <span
                            className="subtopic-bullet-enhanced"
                            style={{ color: topic.color }}
                          >
                            ✓
                          </span>
                          <span className="subtopic-text">{subtopic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Card Border Glow */}
              <div
                className="card-border-glow"
                style={{ background: topic.gradient }}
              ></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="topics-stats-enhanced">
          <div className="stat-item-enhanced">
            <div className="stat-icon-enhanced">🎓</div>
            <div className="stat-value-enhanced">4</div>
            <div className="stat-label-enhanced">Main Themes</div>
          </div>
          <div className="stat-item-enhanced">
            <div className="stat-icon-enhanced">🔬</div>
            <div className="stat-value-enhanced">24+</div>
            <div className="stat-label-enhanced">Research Areas</div>
          </div>
          <div className="stat-item-enhanced">
            <div className="stat-icon-enhanced">🌱</div>
            <div className="stat-value-enhanced">100%</div>
            <div className="stat-label-enhanced">Sustainability Focus</div>
          </div>
          <div className="stat-item-enhanced">
            <div className="stat-icon-enhanced">🌍</div>
            <div className="stat-value-enhanced">Global</div>
            <div className="stat-label-enhanced">Impact Reach</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topics;
