/** Replaceable product identity. Domain and contact values deliberately remain unset. */
export const brand = {
  name: 'Opportunity Checker', parent: 'The Blues', monogram: 'oc',
  description: 'Find opportunities that fit you. Understand eligibility, prepare with confidence, and track your next step.',
  domain: '', contactEmail: '', logo: '', favicon: '/favicon.svg',
  colors: { primary: '#154fe6', ink: '#102034', accent: '#c5f16c' },
};
export const features = { ai: false, payments: false, documentUploads: false, ecosystem: true, push: false };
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
