// From "Jay RaiResume 2026.pdf". Keep wording factual; do not add metrics that aren't on the resume.
export const experience = [
  {
    org: 'SAIC',
    title: 'Associate Systems Engineer · Software Development',
    type: 'job',
    start: '2025-09',
    end: null,
    highlights: [
      'Designed and developed a full-stack PNT receiver analysis platform (live ingestion, playback, historical analysis).',
      'Co-led modernization of a legacy PyQt application to Vue.',
      'Architected licensing and Electron desktop packaging for external Windows distribution.',
      'Reengineered a raw bitstream receiver-data pipeline with Python parallel processing.',
      'Rebuilt the developer server on Windows Server 2022 with Active Directory, RAID arrays, and Synology backups.',
      'Built a secondary Proxmox VE server to host Linux VMs.',
      'Set up GitLab runners for CI/CD pipelines that automatically build and host the software.',
      'Domain-controller deployment, Juniper switch configuration, and site-to-site IPsec networking.',
    ],
    projects: ['saic-pnt-platform'],
  },
  {
    org: 'Optimus Cyber Technology',
    title: 'Full-Stack Developer Intern',
    type: 'internship',
    start: '2024-06',
    end: '2024-09',
    highlights: [
      'Built a responsive React / Express / Node.js site with REST APIs, reCAPTCHA, and continuous deployment on IIS.',
      'Built and administered Azure VM and Active Directory environments.',
      'Supported DFIR and threat-intelligence work after a ransomware incident.',
    ],
    projects: ['optimus-full-stack'],
  },
  {
    org: 'University of California, Santa Cruz',
    title: 'B.A. Computer Science',
    type: 'education',
    start: '2023-09',
    end: '2025-06',
    highlights: [],
    projects: ['project-aria', 'ddqn-trading'],
  },
  {
    org: 'CompTIA',
    title: 'Security+ (SY0-701)',
    type: 'certification',
    start: '2026-12',
    end: '2026-12',
    highlights: [],
    projects: [],
  },
]

export const skills = {
  Languages: ['Python', 'JavaScript', 'C++', 'C'],
  Frameworks: ['Vue.js', 'React', 'Node.js', 'Flask', 'Electron', 'PyQt'],
  'ML / AI': ['PyTorch', 'TensorFlow', 'NLP', 'Machine Learning'],
  'Cloud & Infra': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Proxmox VE', 'Windows Server', 'Synology', 'GitLab CI/CD', 'Nginx', 'IIS', 'Git'],
  'Networks & Security': ['Active Directory', 'IPsec', 'Juniper', 'CompTIA Security+ (SY0-701)'],
  Domain: ['PNT', 'Full-Stack Development'],
}
