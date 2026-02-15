import React, { useState } from "react";
 
const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Page Header */}
        <div className="about-page-header">
          <h1 className="page-title">About GCGH 2026</h1>
          <div className="title-underline"></div>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="tab-panel">
              <div className="text-content">
                <p>
                  The{" "}
                  <strong>
                    1st National Seminar on Green Chemistry and Green Hydrogen
                    (GCGH 2026)
                  </strong>
                  will be held on <strong>June 07, 2026</strong>, at
                  <strong>
                    {" "}
                    Tissemsilt University – Ahmed Ben Yahia Elwancharissi,
                    Algeria
                  </strong>
                  . This inaugural edition represents a significant step toward
                  promoting sustainable scientific research and innovation
                  within Algeria.
                </p>

                <p>
                  The seminar is organized by the{" "}
                  <strong>
                    Materials Chemistry and Applications Laboratory (LCMA)
                  </strong>
                  within the Faculty of Sciences and Technology, under the
                  supervision of the
                  <strong>
                    {" "}
                    Ministry of Higher Education and Scientific Research of
                    Algeria
                  </strong>
                  . It aims to establish a national platform for knowledge
                  exchange in green chemistry, renewable energies, and
                  environmentally responsible technologies.
                </p>

                <p>
                  GCGH 2026 seeks to provide a comprehensive state-of-the-art
                  overview of chemical sciences, with special emphasis on
                  environmentally benign processes, sustainable materials,
                  hydrogen production technologies, and clean energy systems.
                  The seminar encourages interdisciplinary collaboration among
                  chemists, physicists, engineers, environmental scientists, and
                  industry professionals.
                </p>

                <p>
                  By bridging theoretical research and practical implementation,
                  the event aspires to address pressing environmental and energy
                  challenges while strengthening cooperation between Algerian
                  and international research laboratories. It also aims to
                  enhance scientific expertise, human potential, and laboratory
                  resources dedicated to sustainable development.
                </p>

                <div className="about-highlight">
                  <p>
                    We look forward to welcoming you to{" "}
                    <strong>GCGH 2026 in Tissemsilt, Algeria</strong>, a
                    distinguished scientific gathering dedicated to advancing
                    green chemistry, green hydrogen, and sustainable
                    technologies, proudly organized by the Materials Chemistry
                    and Applications Laboratory at Tissemsilt University.
                  </p>
                </div>
              </div>

              {/* Organized Section */}
              <div className="organized-section">
                <h3 className="organized-title">Organized by</h3>

                <div className="organized-grid">
                  <div className="organizer">
                    <p className="organizer-name">
                      Materials Chemistry and Applications Laboratory (LCMA)
                    </p>
                    <p className="organizer-univ">
                      Faculty of Sciences and Technology
                    </p>
                    <p className="organizer-univ">
                      Tissemsilt University – Ahmed Ben Yahia Elwancharissi
                    </p>
                  </div>

             

                   
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
