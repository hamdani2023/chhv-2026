import React, { useState } from "react";

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  link?: string;
  copyable?: boolean;
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState<string | null>(null);

  const contactInfo: ContactInfo[] = [
    {
      icon: "📧",
      label: "Email",
      value: "cvhv2026@gmail.com",
      link: "mailto:cvhv2026@gmail.com",
      copyable: true,
    },
    {
      icon: "🌐",
      label: "Website",
      value: "univtissemsilt.dz/conferences/cvhv2026",
      link: "https://www.univtissemsilt.dz/conferences/cvhv2026",
      copyable: false,
    },
    {
      icon: "📍",
      label: "Location",
      value: "Tissemsilt University, Algeria",
      link: "https://maps.app.goo.gl/it4bg2Xw51jWQLBH7",
      copyable: false,
    },
    {
      icon: "🏛️",
      label: "Institution",
      value: "Ahmed Ben Yahia Elwancharissi",
      copyable: false,
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Construct mailto link with form data
    const subject = encodeURIComponent(formData.subject || "GCGH 2026 Inquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:cvhv2026@gmail.com?subject=${subject}&body=${body}`;
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <div className="header-badge">
            <span className="badge-icon">💬</span>
            <span className="badge-text">Get In Touch</span>
          </div>
          <h1 className="contact-title">Contact Us</h1>
        </div>

        {/* Main Content Grid */}
        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info-section">
            <div className="info-card">
              <h2 className="info-title">
                <span className="title-icon">📞</span>
                Contact Information
              </h2>
              <p className="info-description">
                Reach out to us through any of the following channels
              </p>

              <div className="contact-items">
                {contactInfo.map((item, index) => (
                  <div key={index} className="contact-item">
                    <div className="contact-item-icon">{item.icon}</div>
                    <div className="contact-item-content">
                      <div className="contact-item-label">{item.label}</div>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="contact-item-value link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="contact-item-value">{item.value}</div>
                      )}
                    </div>
                    {item.copyable && (
                      <button
                        className="copy-button"
                        onClick={() => copyToClipboard(item.value, item.label)}
                        title="Copy to clipboard"
                      >
                        {copied === item.label ? "✓" : "📋"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
