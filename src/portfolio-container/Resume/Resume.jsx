import React, { useState, useEffect } from "react";
import ScreenHeading from "../../utilities/ScreenHeading/ScreenHeading";
import ScrollService from '../../utilities/ScrollService';
import Animations from '../../utilities/Animations';
import "./Resume.css";

const Resume = (props) => {
  /* STATES */
  const [selectedBulletIndex, setSelectedBulletIndex] = useState(0);
  const [carousalOffsetStyle, setCarousalOffsetStyle] = useState({});

  let fadeInScreenHandler = (screen) => {
    if (screen.fadeInScreen !== props.id)
      return;

    Animations.animations.fadeInScreen(props.id);
  };
  
  const fadeInSubscription = ScrollService.currentScreenFadeIn.subscribe(fadeInScreenHandler);

  /* REUSABLE MINOR COMPONENTS */
  const ResumeHeading = (props) => {
    return (
      <div className="resume-heading">
        <div className="resume-main-heading">
          <div className="heading-bullet"></div>
          {props.link ? (
            <a
              href={props.link}
              target="_blank"
              rel="noopener noreferrer"
              className="heading-link"
            >
              {props.heading ? props.heading : ""}
            </a>
          ) : (
            <span>{props.heading ? props.heading : ""}</span>
          )}
          {props.fromDate && props.toDate ? (
            <div className="heading-date">
              {props.fromDate + "-" + props.toDate}
            </div>
          ) : (
            <div></div>
          )}
        </div>
        <div className="resume-sub-heading">
          <span>{props.subHeading ? props.subHeading : ""}</span>
        </div>
        <div className="resume-heading-description">
          <span>{props.description ? props.description : ""}</span>
        </div>
      </div>
    );
  };

  /* STATIC RESUME DATA */
  const resumeBullets = [
    { label: "Education", logoSrc: "education.svg" },
    { label: "Work History", logoSrc: "work-history.svg" },
    { label: "Programming Skills", logoSrc: "programming-skills.svg" },
    { label: "Projects", logoSrc: "projects.svg" },
    { label: "Training / Courses", logoSrc: "work-history.svg" },
    { label: "Interests", logoSrc: "interests.svg" },
  ];

  const programmingSkillsDetails = [
    { skill: "C#", ratingPercentage: 85 },
    { skill: "ASP.NET Core", ratingPercentage: 90 },
    { skill: "Entity Framework", ratingPercentage: 88 },
    { skill: "React JS", ratingPercentage: 85 },
    { skill: "Next.js", ratingPercentage: 82 },
    { skill: "TypeScript", ratingPercentage: 80 },
    { skill: "SQL Server", ratingPercentage: 85 },
    { skill: "MySQL", ratingPercentage: 80 },
    { skill: "REST API", ratingPercentage: 85 },
    { skill: "GraphQL", ratingPercentage: 82 },
    { skill: "Apache Kafka", ratingPercentage: 78 },
    { skill: "gRPC", ratingPercentage: 78 },
    { skill: "Microservices", ratingPercentage: 82 },
    { skill: "Docker", ratingPercentage: 85 },
    { skill: "Dokploy", ratingPercentage: 80 },
    { skill: "CI/CD", ratingPercentage: 80 },
    { skill: "Kubernetes", ratingPercentage: 72 },
    { skill: "AWS", ratingPercentage: 72 },
    { skill: "Terraform", ratingPercentage: 70 },
    { skill: "Linux", ratingPercentage: 82 },
    { skill: "Shell Scripting", ratingPercentage: 75 },
    { skill: "Prometheus", ratingPercentage: 70 },
    { skill: "Grafana", ratingPercentage: 70 },
    { skill: "Git & GitHub", ratingPercentage: 85 },
  ];

  const softSkillsDetails = [
    { skill: "Problem Solving", ratingPercentage: 88 },
    { skill: "Team Collaboration", ratingPercentage: 90 },
    { skill: "Communication", ratingPercentage: 85 },
    { skill: "Time Management", ratingPercentage: 83 },
    { skill: "Adaptability", ratingPercentage: 87 },
    { skill: "Critical Thinking", ratingPercentage: 85 },
  ];

  const projectsDetails = [
    {
      title: "Rongta RLS 1100 Scale Integration",
      duration: { fromDate: "2026", toDate: "2026" },
      description:
        "Integrated the Rongta RLS 1100 weighing scale with a modern web solution using React.js and .NET 8. Enabled direct device communication via vendor DLL (P/Invoke), automatic network discovery/IP configuration, real-time sales data sync every 30 seconds, VAT handling, and automatic order/transaction ID generation with structured logging for reliability.",
      subHeading: "Technologies Used: React.js, ASP.NET Core .NET 8, EF Core, SQL, Native DLL Integration (P/Invoke)",
    },
    {
      title: "Limtech ERP",
      link: "https://limtecherp.com/",
      duration: { fromDate: "2025", toDate: "2026" },
      description:
        "A modern ERP system powered by .NET microservices, Apache Kafka, and gRPC for secure, scalable enterprise operations. Includes supply chain modules for real-time inventory and procurement, HR modules for employee management, payroll and performance tracking, and accounts modules with chart of accounts, ledger, vouchers, and financial reports.",
      subHeading: "Technologies Used: .NET Core, Kafka, gRPC, Microservices",
    },
    {
      title: "PocketX (POS System)",
      link: "https://dev.pocketx.app/",
      duration: { fromDate: "2024", toDate: "2025" },
      description:
        "A modern POS solution built to simplify sales and inventory management for both online and in-store operations. Features a responsive Next.js UI, seamless .NET Core backend integration, and core modules for sales, purchase, inventory, and customer loyalty programs.",
      subHeading: "Technologies Used: .NET Core, Next.js, GraphQL",
    },
    {
      title: "ERPX",
      link: "https://erp-dev.xeonsoftware.com/",
      duration: { fromDate: "2020", toDate: "2024" },
      description:
        "An ERP solution built to automate HR and business processes. Includes employee management, leave, movement, asset, and contact book modules, with .NET Core and GraphQL backend services and a responsive React.js interface for smooth cross-department workflows.",
      subHeading: "Technologies Used: .NET Core, React.js, GraphQL",
    },
  ];

  const resumeDetails = [
    /* EDUCATION */
    <div className="resume-screen-container" key="education">
      <ResumeHeading
        heading={"Bangladesh University of Business & Technology"}
        subHeading={"B.Sc. in Computer Science & Engineering"}
        fromDate={"2015"}
        toDate={"2019"}
      />
      <ResumeHeading
        heading={"Kushtia Polytechnic Institute"}
        subHeading={"Diploma in Engineering (Computer Technology)"}
        fromDate={"2009"}
        toDate={"2014"}
      />
    </div>,
    /* WORK EXPERIENCE */
    <div className="resume-screen-container" key="work-experience">
      <div className="work-experience-scroll">
        <div className="experience-container">
          <ResumeHeading
            heading={"Xeon Technology Ltd"}
            subHeading={"SOFTWARE ENGINEER"}
            fromDate={"2021"}
            toDate={"2024"}
          />
          <div className="experience-description">
            <span className="resume-description-text">
              Previously worked as a Software Engineer at Xeon Technology Ltd, Mirpur-10, Dhaka.
            </span>
          </div>
          <div className="experience-description">
            <span className="resume-description-text">
              - Developed web applications using .NET Web API and React, improving scalability and user experience.
            </span>
            <br />
            <span className="resume-description-text">
              - Developed new features and enhancements using React and TypeScript.{" "}
            </span>
            <br />
            <span className="resume-description-text">
              - Implemented REST APIs to connect the application to backend services.{" "}
            </span>
            <br />
            <span className="resume-description-text">
              - Collaborated with cross-functional teams to ensure timely delivery of project milestones.
            </span>
            <br />
            <span className="resume-description-text">
              - Debugged and resolved application issues to improve user experience.
            </span>
            <br />
          </div>
        </div>

        <div className="experience-container">
          <ResumeHeading
            heading={"Limerick Resources Ltd"}
            subHeading={"SOFTWARE ENGINEER"}
            fromDate={"2025"}
            toDate={"Present"}
          />
          <div className="experience-description">
            <span className="resume-description-text">
              Currently working as a Software Engineer at Limerick Resources Ltd, Mohammadpur, Dhaka.
            </span>
          </div>
          <div className="experience-description">
            <span className="resume-description-text">
              - Designed and developed a secure and scalable ERP system using .NET Core.
            </span>
            <br />
            <span className="resume-description-text">
              - Implemented efficient database interactions with Entity Framework, ensuring optimized transaction handling.{" "}
            </span>
            <br />
            <span className="resume-description-text">
              - Enhanced API performance, reducing response time by 30% through Redis caching and query optimization.{" "}
            </span>
            <br />
            <span className="resume-description-text">
              - Independently deployed the ERP project (limtecherp.com) on a VPS server using Docker and Dokploy with CI/CD.
            </span>
            <br />
          </div>
        </div>
      </div>
    </div>,
    /* PROGRAMMING SKILLS */
    <div
      className="resume-screen-container programming-skills-container"
      key="programming-skills"
    >
      <div className="skills-section-full">
        <div className="skills-section-label">Skills</div>
        <div className="skills-grid">
          {programmingSkillsDetails.map((skill, index) => (
            <div className="skill-parent" key={index}>
              <div className="heading-bullet"></div>
              <span>{skill.skill}</span>
              <div className="skill-percentage">
                <div
                  style={{ width: skill.ratingPercentage + "%" }}
                  className="active-percentage-bar"
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="skills-section-label soft-skills-label">Soft Skills</div>
        <div className="skills-grid">
          {softSkillsDetails.map((skill, index) => (
            <div className="skill-parent" key={index}>
              <div className="heading-bullet"></div>
              <span>{skill.skill}</span>
              <div className="skill-percentage">
                <div
                  style={{ width: skill.ratingPercentage + "%" }}
                  className="active-percentage-bar"
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    /* PROJECTS */
    <div className="resume-screen-container projects-scroll-container" key="projects">
      {projectsDetails.map((proj, index) => (
        <ResumeHeading
          key={index}
          heading={proj.title}
          link={proj.link}
          subHeading={proj.subHeading}
          description={proj.description}
          fromDate={proj.duration.fromDate}
          toDate={proj.duration.toDate}
        />
      ))}
    </div>,
    /* TRAINING / COURSES */
    <div className="resume-screen-container" key="training-courses">
      <ResumeHeading
        heading={"Web Application Development - Dot Net"}
        subHeading={"BASIS Institute of Technology & Management (BITM)"}
      />
      <ResumeHeading
        heading={"DevOps & Cloud Engineering"}
        subHeading={"bongodev.com"}
      />
    </div>,
    /* Interests */
    <div className="resume-screen-container" key="interests">
      <ResumeHeading
        heading="Teaching ICT & Mathematics"
        description="I enjoy teaching ICT and Mathematics, sharing knowledge with students, and helping them build problem-solving skills."
      />
      <ResumeHeading
        heading="Music"
        description="I love listening to soothing music as a way to relax and recharge. Exploring Spotify playlists and skimming through pop charts often gives me the best stress relief and keeps me refreshed."
      />
      <ResumeHeading
        heading="Programming Blogs"
        description="I like reading programming blogs to learn new technologies, best practices, and real-world developer experiences. It helps me stay updated and improve my skills."
      />
    </div>,
  ];

  const handleCarousal = (index) => {
    let offsetHeight = 360;

    let newCarousalOffset = {
      style: { transform: "translateY(" + index * offsetHeight * -1 + "px)" },
    };

    setCarousalOffsetStyle(newCarousalOffset);
    setSelectedBulletIndex(index);
  };

  const getBullets = () => {
    return resumeBullets.map((bullet, index) => (
      <div
        onClick={() => handleCarousal(index)}
        className={
          index === selectedBulletIndex ? "bullet selected-bullet" : "bullet"
        }
        key={index}
      >
        <img
          className="bullet-logo"
          src={new URL(`../../assets/Resume/${bullet.logoSrc}`, import.meta.url).href}
          alt="B"
        />
        <span className="bullet-label">{bullet.label}</span>
      </div>
    ));
  };

  const getResumeScreens = () => {
    return (
      <div
        style={carousalOffsetStyle.style}
        className="resume-details-carousal"
      >
        {resumeDetails.map((ResumeDetail) => ResumeDetail)}
      </div>
    );
  };

  useEffect(() => {
    return () => {
      /* UNSUBSCRIBE THE SUBSCRIPTIONS */
      fadeInSubscription.unsubscribe();
    }
  }, [fadeInSubscription]);

  return (
    <div
      className="resume-container screen-container fade-in"
      id={props.id || ""}
    >
      <div className="resume-content">
        <ScreenHeading title={"Resume"} subHeading={"My formal Bio Details"} />
        <div className="resume-card">
          <div className="resume-bullets">
            <div className="bullet-container">
              <div className="bullet-icons"></div>
              <div className="bullets">{getBullets()}</div>
            </div>
          </div>

          <div className="resume-bullet-details">{getResumeScreens()}</div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
