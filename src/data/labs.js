export const labs = [
  {
    id: 'splunk-siem-investigation',
    labName: 'Lab 01 · Splunk SIEM Investigation',
    status: 'Completed in Lab',
    objective:
      'Install Splunk in an isolated lab, ingest Windows Security logs, search authentication events, write SPL detection queries, and build a monitoring dashboard.',
    environment: 'Splunk Enterprise (Trial/Dev Lab) · Windows Virtual Machine · Isolated Host-Only Network',
    procedure: [
      'Installed Splunk and created a dedicated lab index for Windows event telemetry.',
      'Configured log ingestion for Windows Security event logs.',
      'Queried authentication activity to separate baseline logons from repeated failed attempts.',
      'Saved SPL detection searches and organized counts into a basic SOC triage dashboard.',
    ],
    evidence: {
      label: 'Simulated Lab SPL Query & Output Preview',
      snippet: `index=win_lab sourcetype="WinEventLog:Security" (EventCode=4624 OR EventCode=4625)
| eval status=if(EventCode=4624, "Success", "Failed")
| stats count by TargetUserName, src_ip, status
| sort - count

# Sample Lab Output (Simulated):
# TargetUserName=lab_admin | src_ip=192.0.2.45 | Failed=14 | Success=1`,
    },
    findings:
      'Repeated Event ID 4625 entries from a single documentation test IP (192.0.2.45) followed closely by Event ID 4624 highlighted a simulated credential-guessing sequence.',
    learningOutcome:
      'Practiced end-to-end Splunk log ingestion, SPL filtering/aggregation, and building clear triage panels.',
  },
  {
    id: 'windows-event-log-analysis',
    labName: 'Lab 02 · Windows Event Log Analysis',
    status: 'Completed in Lab',
    objective:
      'Understand core Windows Security log structure, investigate failed and successful authentication events, and interpret high-priority SOC Event IDs.',
    environment: 'Windows Event Viewer · PowerShell Get-WinEvent · Simulated Lab Activity',
    procedure: [
      'Generated controlled logon, failed logon, and test account events in a local lab VM.',
      'Filtered Security logs by Event ID and inspected Logon Type, Account Name, and Workstation Name.',
      'Cross-referenced process creation and audit-clearing events to understand investigative pivots.',
    ],
    eventIds: [
      { id: '4624', meaning: 'Successful logon — verify Logon Type (2 Interactive, 3 Network, 10 RDP)' },
      { id: '4625', meaning: 'Failed logon — inspect failure reason/sub-status and source IP' },
      { id: '4688', meaning: 'Process creation (when auditing enabled) — check parent/child process & command line' },
      { id: '4720', meaning: 'User account created — validate authorized IT change vs persistence attempt' },
      { id: '1102', meaning: 'Audit log cleared — high-priority indicator requiring immediate verification' },
    ],
    evidence: {
      label: 'PowerShell Lab Query (Simulated Host)',
      snippet: `Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625,4624,4720,1102} -MaxEvents 20 |
  Select-Object TimeCreated, Id, Message`,
    },
    findings:
      'Pairing Event ID 4624/4625 with Logon Type and source address quickly differentiates local console typos from remote network authentication probes.',
    learningOutcome:
      'Strengthened familiarity with high-value Windows Event IDs frequently reviewed in L1 SOC triage.',
  },
  {
    id: 'wireshark-network-analysis',
    labName: 'Lab 03 · Wireshark Network Analysis',
    status: 'In Progress',
    objective:
      'Capture and inspect authorized lab network traffic to identify DNS queries, verify TCP handshakes, review HTTP metadata, and spot unusual patterns.',
    environment: 'Wireshark · Authorized Local Lab Capture & Public Training PCAPs',
    procedure: [
      'Opened authorized lab PCAP captures and reviewed Protocol Hierarchy and Conversations.',
      'Filtered DNS requests and responses to trace domain lookups preceding connections.',
      'Analyzed TCP SYN / SYN-ACK / ACK handshakes and followed unencrypted HTTP streams.',
    ],
    evidence: {
      label: 'Wireshark Display Filters Practiced',
      snippet: `dns && !mdns
tcp.flags.syn == 1 && tcp.flags.ack == 0
http.request || http.response
ip.addr == 203.0.113.10`,
    },
    findings:
      'Correlating DNS resolution timestamps with subsequent TCP SYN packets makes it straightforward to trace which process or endpoint initiated an outbound session.',
    learningOutcome:
      'Improved ability to validate network-level IOCs and confirm whether a connection completed successfully.',
  },
  {
    id: 'mitre-attack-exploration',
    labName: 'Lab 04 · MITRE ATT&CK Exploration',
    status: 'In Progress',
    objective:
      'Select foundational attack techniques, study adversary objectives, map associated Windows/network log sources, and document detection and mitigation ideas.',
    environment: 'MITRE ATT&CK Matrix · Local Notes & Splunk Lab Mapping',
    procedure: [
      'Selected common SOC-relevant techniques (e.g., T1110 Brute Force, T1078 Valid Accounts, T1059 Command & Scripting Interpreter).',
      'Identified telemetry sources needed to observe each technique (Windows Security, Sysmon, EDR).',
      'Documented detection ideas, benign-positive edge cases, and practical mitigations (MFA, least privilege).',
    ],
    evidence: {
      label: 'Technique Mapping Summary',
      snippet: `Technique : T1110 - Brute Force
Tactic    : Credential Access
Telemetry : Windows Security 4625 (Failed), 4624 (Success)
Mitigation: Account lockout policy, MFA, IP rate limiting`,
    },
    findings:
      'Understanding why a technique generates specific logs prevents writing overly narrow rules that miss variations.',
    learningOutcome:
      'Connected daily alert investigation vocabulary to standardized MITRE ATT&CK tactics and techniques.',
  },
];

export const labTerminology = [
  { term: 'Windows Event Log', definition: 'Structured record of system, security, and application events on Windows.' },
  { term: 'Event ID', definition: 'Numerical identifier representing a specific type of recorded Windows activity.' },
  { term: 'SPL', definition: 'Search Processing Language used to query, filter, and analyze events in Splunk.' },
  { term: 'Sysmon', definition: 'Microsoft Sysinternals service recording detailed process, network, and file creation telemetry.' },
  { term: 'Wireshark', definition: 'Network protocol analyzer used to inspect packet captures in detail.' },
  { term: 'TCP Handshake', definition: 'Three-step connection establishment sequence: SYN, SYN-ACK, and ACK.' },
  { term: 'DNS', definition: 'Domain Name System that translates human-readable domain names into IP addresses.' },
];
