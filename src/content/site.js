// Site-wide facts. Every value here must trace back to the resume or Jay's own confirmation.

export const site = {
  name: 'Jay Rai',
  url: 'https://jyrai.com',
  role: 'Associate Systems Engineer, SAIC',
  tagline: 'Software & Systems Engineering · Cybersecurity · Aerospace & Defense',
  pitch:
    'Full-stack engineering software, from receiver data pipelines to desktop apps, built with a security-first mindset.',
  clearance: 'Active DCSA Clearance',
  location: 'Los Angeles, California',
  certifications: [{ name: 'CompTIA Security+ (SY0-701)', earned: '2026-12', verifyUrl: null }],
  email: "jayrai01@gmail.com",
  links: {
    linkedin: null, // resume shows handle "jay-rai0"
    github: null,
    youtube: 'https://www.youtube.com/@codewithj3625', // shown as "YouTube: CodeWithJay" (label set in HomePage.vue)
    codewithjSite: null,
  },
  resumePdf: null, // On hold until the resume review is done; then set to '/resume.pdf' and add the file to /public
  focus: ['Software', 'Systems', 'Security', 'ML'],
}
