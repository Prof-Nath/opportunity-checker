/** Owner-approved display identity. Change these together after naming and legal review. */
export const brand = {
  name: 'Opportunity Checker', parent: 'The Blues', monogram: 'oc',
  tagline: 'YOUR NEXT STEP STARTS HERE', workspaceLabel: 'YOUR OPPORTUNITY WORKSPACE',
  betaNotice: 'Working product name. Private beta development.',
  description: 'Find opportunities that fit you. Understand eligibility, prepare with confidence, and track your next step.',
  // Empty until an owner-approved public origin exists. Never derive it from a staging request.
  domain: '', contactEmail: 'thebluesinternational@gmail.com', supportEmail: 'thebluessupport@gmail.com',
  logo: '/brand/waypoint.svg', logoDark: '/brand/waypoint-dark.svg', favicon: '/brand/waypoint.svg',
  logoConcepts: [{name:'Waypoint',light:'/brand/waypoint.svg',dark:'/brand/waypoint-dark.svg'},{name:'Horizon',light:'/brand/horizon.svg',dark:'/brand/horizon-dark.svg'},{name:'Confluence',light:'/brand/confluence.svg',dark:'/brand/confluence-dark.svg'}],
  colors: { primary: '#2459d6', ink: '#12213b', accent: '#d9f285' },
};
export const features = { ai: false, payments: false, documentUploads: false, ecosystem: true, accountLinking: false, push: false };
/** Verified public NathLab destinations. Keep cross-product identity in one place. */
export const learningPartner = {
  name: 'NathLab', catalogue: 'https://nathlab.prof-nath.chatgpt.site/explore',
  pathways: {
    python: 'https://nathlab.prof-nath.chatgpt.site/explore/python',
    cybersecurity: 'https://nathlab.prof-nath.chatgpt.site/explore/cybersecurity',
    web: 'https://nathlab.prof-nath.chatgpt.site/explore/web',
    ai: 'https://nathlab.prof-nath.chatgpt.site/explore/ai',
    design: 'https://nathlab.prof-nath.chatgpt.site/explore/design',
  },
} as const;
export const categories = ['Scholarship','Bursary','Grant','Internship','SIWES / Industrial training','Graduate program','Traineeship','Fellowship','Research','Exchange','Bootcamp','Certification','Competition','Hackathon','Conference','Startup grant','Accelerator / Incubator','Volunteer','Youth / Leadership','Other'];
// Keep historical V0–V5 values readable and selectable; new stages are additive.
export const stages = ['Saved','Interested','Preparing','Ready to Apply','Applied','Interview/Next Stage','Offer/Award','Rejected','Withdrawn','Submitted','Under review','Interview / assessment','Offer received','Closed / expired'];
export const educationLevels = ['Undergraduate','Graduate','Postgraduate','Secondary school','Other'];
export const operations = { pageSize: 12, maxPageSize: 24, notificationDays: 90, auditDays: 365, importLogDays: 90, rateWindowSeconds: 60, readLimit: 120, writeLimit: 60, adminLimit: 30, importLimit: 10 };
