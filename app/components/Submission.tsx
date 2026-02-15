import React from "react";

interface Template {
  title: string;
  link: string;
  icon: string;
  downloadText: string;
}

const Submission: React.FC = () => {
  const templates: Template[] = [
    {
      title: "Microsoft Word Template (En)",
      link: "./templates/conference-template-en.docx",
      icon: "📝",
      downloadText: "Download (.docx)",
    },
    {
      title: "Microsoft Word Template (Ar)",
      link: "./templates/conference-template-ar.docx",
      icon: "📝",
      downloadText: "Download (.docx)",
    },
    {
      title: "LaTeX Template",
      link: "./templates/conference-latex-template.zip",
      icon: "📦",
      downloadText: "Download (.zip)",
    },
    {
      title: "Overleaf",
      link: "https://www.overleaf.com/latex/templates",
      icon: "🌐",
      downloadText: "Access Online Template",
    },
  ];

  const guidelines = [
    {
      title: "Languages Accepted",
      content: "English, French, Arabic",
      icon: "🌍",
    },
    {
      title: "Abstract Language",
      content: "Must be written in English",
      icon: "🇬🇧",
    },
    {
      title: "Word Limit",
      content: "Maximum 300 words",
      icon: "📊",
    },
    {
      title: "Content Requirements",
      content: "Must include objectives, methodology, results, and conclusions",
      icon: "✓",
    },
    {
      title: "Keywords",
      content: "3-5 keywords required",
      icon: "🔑",
    },
    {
      title: "Submission Format",
      content: "PDF format (.pdf)",
      icon: "💾",
    },
  ];

  const importantDates = [
    {
      event: "Submission Deadline",
      date: "April 15th, 2026",
      icon: "📅",
    },
    {
      event: "Notification of Acceptance",
      date: "May 15th, 2026",
      icon: "✉️",
    },
    {
      event: "Conference Date",
      date: "June 7th, 2026",
      icon: "🎯",
    },
  ];

  return (
    <section className="submission-section" id="submission">
      <div className="submission-container">
        {/* Header */}
        <div className="submission-header">
          <h1 className="submission-title">Submission Guidelines</h1>
          <p className="submission-subtitle">
            The 1st National Seminar on Green Chemistry and Green Hydrogen (GCGH
            2026)
          </p>
          <div className="submission-alert">
            <span className="alert-icon">⚠️</span>
            <p>
              Carefully follow these guidelines to ensure your manuscript meets
              all requirements. Non-compliant submissions may be returned
              without review.
            </p>
          </div>
        </div>

        {/* Templates Section */}
        <div className="templates-section">
          <div className="section-header">
            <h2>📄 Manuscript Templates</h2>
            <p>
              All submissions must use the official conference templates for
              consistent formatting.
            </p>
          </div>
          <div className="templates-grid">
            {templates.map((template, index) => (
              <a
                key={index}
                href={template.link}
                className="template-card"
                target={template.link.startsWith("http") ? "_blank" : "_self"}
                rel={
                  template.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                download={!template.link.startsWith("http")}
              >
                <span className="template-icon">{template.icon}</span>
                <h3>{template.title}</h3>
                <span className="download-text">{template.downloadText}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Submission Guidelines Grid */}
        <div className="guidelines-section">
          <div className="section-header">
            <h2>📋 Abstract Preparation Guidelines</h2>
          </div>
          <div className="guidelines-grid">
            {guidelines.map((guideline, index) => (
              <div key={index} className="guideline-card">
                <span className="guideline-icon">{guideline.icon}</span>
                <h3>{guideline.title}</h3>
                <p>{guideline.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* File Format Section */}
        <div className="format-section">
          <div className="format-card">
            <h2>💾 File Format & Compliance</h2>
            <p>
              Submit final manuscripts exclusively in PDF format. Other formats
              will not be accepted.
            </p>
          </div>
        </div>

        {/* Submission Actions */}
        <div className="submission-actions">
          <h2>🚀 Electronic Submission</h2>
          <p className="actions-subtitle">
            Submit manuscripts through the official portal
          </p>
          <div className="action-buttons">
            <a
              href="https://forms.google.com"
              className="submit-button primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="button-icon">📤</span>
              Submit via Google Form
            </a>
           
            <a
              href="mailto:cvhv2026@gmail.com"
              className="submit-button secondary"
            >
              <span className="button-icon">✉️</span>
              Email Submission
            </a>
            
          </div>
        </div>

        {/* Additional Info */}
        <div className="additional-info">
          <div className="info-card">
            <h3>📧 Contact Information</h3>
            <p>
              <strong>Email:</strong> cvhv2026@gmail.com
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a
                href="https://www.univtissemsilt.dz/conferences/cvhv2026"
                target="_blank"
                rel="noopener noreferrer"
              >
                univtissemsilt.dz/conferences/cvhv2026
              </a>
            </p>
          </div>
          <div className="info-card">
            <h3>🎓 Target Audience</h3>
            <p>
              Academics, researchers, PhD and Master students, and professionals
              interested in green chemistry, green hydrogen, and sustainable
              technologies.
            </p>
          </div>
          <div className="info-card">
            <h3>💰 Registration Fees</h3>
            <p>Participation is free of charge / subject to registration</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Submission;
