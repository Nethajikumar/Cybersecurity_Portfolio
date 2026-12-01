import { Terminal, ShieldAlert, Network, Layers, Code2, Cpu, Globe, CloudSun } from 'lucide-react';

const visualConfig = {
  siem: {
    icon: Terminal,
    label: 'SPLUNK · WIN-SEC · SYSMON',
    line1: 'index=lab_win_sec EventCode=4625',
    line2: 'src_ip=192.0.2.45 · simulated_triage',
  },
  phishing: {
    icon: ShieldAlert,
    label: 'EMAIL TRIAGE · IOC CHECK',
    line1: 'spf=fail · dmarc=fail · defanged_url',
    line2: 'hxxps://login-verify[.]example',
  },
  network: {
    icon: Network,
    label: 'WIRESHARK · PCAP LAB',
    line1: 'dns.flags.response == 0 · TCP SYN',
    line2: 'dst=203.0.113.10 · port=443',
  },
  mitre: {
    icon: Layers,
    label: 'MITRE ATT&CK · MAPPING',
    line1: 'T1110 · T1059 · T1053',
    line2: 'Telemetry -> Detection -> Mitigation',
  },
  'dev-weather': {
    icon: CloudSun,
    label: 'REACT · REST API · UI',
    line1: 'GET /forecast?q=Chennai',
    line2: 'Async states · Responsive cards',
  },
  'dev-dash': {
    icon: Code2,
    label: 'REACT · PRODUCTIVITY UI',
    line1: 'PrepDash · Module Tracker',
    line2: 'LocalStorage sync · Clean UX',
  },
  'dev-sim': {
    icon: Cpu,
    label: 'SYSTEM DESIGN · SVG',
    line1: 'Client -> LB -> Cache -> DB',
    line2: 'Interactive architecture flow',
  },
  'dev-ml': {
    icon: Cpu,
    label: 'PYTHON · CLASSIFICATION',
    line1: 'Leaf Image Preprocessing',
    line2: 'Public benchmark dataset',
  },
  'dev-web': {
    icon: Globe,
    label: 'WEB · RESPONSIVE LAYOUT',
    line1: 'Vijayan Groups Showcase',
    line2: 'Mobile-first sections & SEO',
  },
  'dev-app': {
    icon: Code2,
    label: 'WEB APPLICATION · WORKFLOW',
    line1: 'Filter · Validate · Confirm',
    line2: 'Reusable component architecture',
  },
};

export default function ProjectVisual({ visualType, category }) {
  const cfg = visualConfig[visualType] || visualConfig['dev-app'];
  const Icon = cfg.icon;
  const isSecurity = category === 'Cybersecurity';

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#263449] bg-[#0B1120] p-4 bg-soc-grid">
      <div className="flex items-center justify-between gap-2 border-b border-[#263449]/80 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#263449]" />
          <span className="h-2 w-2 rounded-full bg-[#263449]" />
          <span className="h-2 w-2 rounded-full bg-[#22D3EE]/70" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
          {cfg.label}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
            isSecurity
              ? 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]'
              : 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E]'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 font-mono text-xs">
          <p className="truncate text-[#F8FAFC]">{cfg.line1}</p>
          <p className="mt-0.5 truncate text-[#94A3B8]">{cfg.line2}</p>
        </div>
      </div>
    </div>
  );
}
