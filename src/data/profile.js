export const profile = {
  initials: "NK",
  name: "Nethaji K",
  headline: "SOC Analyst | Cybersecurity | Developer",
  fullHeadline: "SOC Analyst | Cybersecurity Enthusiast | Software Developer",
  tagline: "Monitoring threats. Investigating incidents. Building solutions.",
  heroSummary:
    "I work with security monitoring, alert investigation and endpoint security, while continuing to build my knowledge in cybersecurity and software development.",
  heroBadges: ["SIEM", "EDR", "Threat Investigation", "React"],
  location: "Tiruvannamalai, Tamil Nadu, India",
  // Replace with your active public contact email, LinkedIn, and GitHub profile URLs
  email: "nethajik.mail@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/nethaji7/",
  githubUrl: "https://github.com/Nethajikumar",
  resumePath:
    "https://drive.google.com/file/d/1WhIlzBunavsnEkDNFhDeKd3Gz33Q4qL_/view?usp=drive_link",
  resumeFilename: "Nethaji_K_SOC_Analyst_Resume.pdf",
  // Optional: set VITE_FORMSPREE_ID in .env or replace null with your Formspree form ID (e.g., 'xyzabcde')
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || "",
  highlights: [
    {
      id: "experience",
      label: "Experience",
      value: "SOC / IT Operations experience",
      detail: "Technical Trainee · IT Operations & Monitoring",
    },
    {
      id: "tools",
      label: "Security Tools",
      value: "Splunk and CrowdStrike Falcon",
      detail: "SIEM search & endpoint telemetry triage",
    },
    {
      id: "education",
      label: "Education",
      value: "MSc Computer Science",
      detail: "2024 Graduate · CGPA 8.69",
    },
    {
      id: "focus",
      label: "Focus",
      value: "Security Monitoring and Investigation",
      detail: "Alert triage, IOC validation & escalation",
    },
  ],
  aboutParagraphs: [
    "I'm a Computer Science postgraduate with hands-on experience in SOC monitoring and IT operations. My experience includes security alert monitoring, investigation, IOC validation, endpoint security monitoring and incident escalation using platforms such as Splunk and CrowdStrike Falcon.",
    "I'm interested in developing my expertise in Security Operations, Threat Detection and Incident Response. I also have a background in software development, which helps me approach technical problems with a combination of programming and security knowledge.",
  ],
};
