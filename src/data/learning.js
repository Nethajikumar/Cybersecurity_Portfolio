export const learningTopics = [
  {
    id: 'siem-detection',
    topic: 'SIEM & Detection Engineering',
    status: 'Actively Studying',
    currentUnderstanding:
      'Comfortable running basic Splunk searches for authentication and endpoint triage; practicing correlation logic, threshold tuning, and MITRE ATT&CK mapping.',
    resources: ['Splunk Search Documentation', 'Home Lab Windows + Sysmon Ingestion'],
    practicalExercises: [
      'Writing SPL queries for brute-force patterns (Event IDs 4625 / 4624)',
      'Building basic triage summary tables with stats and eval',
      'Reducing false positives by excluding known service accounts in lab tests',
    ],
  },
  {
    id: 'network-security',
    topic: 'Network Security',
    status: 'Ongoing Foundation',
    currentUnderstanding:
      'Solid grasp of TCP/IP, DNS, HTTP, and common ports; continuing hands-on packet analysis in Wireshark.',
    resources: ['Wireshark User Guide', 'Public Security PCAP Exercises'],
    practicalExercises: [
      'Inspecting DNS queries and NXDOMAIN spikes',
      'Verifying TCP three-way handshakes and RST patterns',
    ],
  },
  {
    id: 'incident-response',
    topic: 'Incident Response',
    status: 'Actively Studying',
    currentUnderstanding:
      'Practiced L1 alert triage, evidence documentation, and escalation workflows; studying containment and eradication phases.',
    resources: ['NIST SP 800-61 Concepts', 'SOC Triage Playbook Notes'],
    practicalExercises: [
      'Writing concise escalation summaries with timeline, affected host, and IOCs',
      'Distinguishing false positives from benign positives',
    ],
  },
  {
    id: 'threat-intelligence',
    topic: 'Threat Intelligence & IOC Analysis',
    status: 'Ongoing Practice',
    currentUnderstanding:
      'Experienced in validating IPs, domains, URLs, and file hashes during alert triage; learning how threat feeds map to TTPs.',
    resources: ['MITRE ATT&CK Framework', 'OSINT Reputation Workflows'],
    practicalExercises: [
      'Safely defanging indicators before sharing notes',
      'Checking domain age, ASN context, and hash reputation',
    ],
  },
  {
    id: 'endpoint-security',
    topic: 'Endpoint Security',
    status: 'Practical Exposure',
    currentUnderstanding:
      'Hands-on exposure monitoring endpoint detections in CrowdStrike Falcon and reviewing Windows Security/Sysmon telemetry.',
    resources: ['CrowdStrike Falcon Console Exposure', 'Windows Internals & Sysmon Basics'],
    practicalExercises: [
      'Reviewing parent-child process trees for suspicious script execution',
      'Checking Event ID 4688 and Sysmon Event ID 1 context',
    ],
  },
  {
    id: 'linux-fundamentals',
    topic: 'Linux Fundamentals',
    status: 'Foundational',
    currentUnderstanding:
      'Familiar with essential CLI navigation, file permissions, process inspection, and reading auth/syslog files.',
    resources: ['Linux Command Line Basics', 'OverTheWire Bandit Concepts'],
    practicalExercises: [
      'Searching /var/log/auth.log patterns using grep and awk',
      'Inspecting running processes and listening sockets',
    ],
  },
  {
    id: 'cloud-security',
    topic: 'Cloud Security Fundamentals',
    status: 'Planned Next',
    currentUnderstanding:
      'Introductory understanding of shared responsibility and IAM concepts; scheduled for structured study after core SIEM labs.',
    resources: ['Cloud Shared Responsibility Docs', 'IAM & Audit Logging Overview'],
    practicalExercises: [
      'Reviewing cloud authentication audit log concepts (planned)',
    ],
  },
];
