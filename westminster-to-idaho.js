// Configuration Variables
const NEW_DOMAIN = "https://northpointrecovery.com";

// 1:1 redirects (path only, no query params considered for matching)
const REDIRECT_MAP = {
  "/": "/location/westminster-co/",
  "/about-us/": "/about/",
  "/about-us/company/": "/about/our-team/",
  "/patient-care-team/": "/location/westminster-co/patient-care-team/",
  "/about-us/faq/": "/resources/faq/",
  "/addiction-programs/": "/drug-addiction/",
  "/addiction-programs/aftercare-program/": "/aftercare-planning/",
  "/addiction-programs/alcohol-detox/": "/medical-detox/",
  "/addiction-programs/alumni-program/": "/alumni/",
  "/addiction-programs/co-occurring-disorders/": "/dual-diagnosis/",
  "/addiction-programs/drug-detox/": "/medical-detox/",
  "/admissions/": "/admissions-process/",
  "/authorization-to-disclose-health-information/": "/authorization-to-release-information/",
  "/contact-us/": "/contact-us/",
  "/contact-us/careers/": "/about/careers/",
  "/contact-us/verify-insurance/": "/verify-your-insurance/",
  "/facility-tour/": "/location/westminster-co/",
  "/mental-health-programs/": "/dual-diagnosis/",
  "/mental-health-programs/anxiety-treatment/": "/dual-diagnosis/",
  "/mental-health-programs/cognitive-behavioral-therapy/": "/therapies/cognitive-behavioral-therapy/",
  "/mental-health-programs/depression-treatment/": "/dual-diagnosis/",
  "/mental-health-programs/dialectical-behavior-therapy/": "/therapies/dialectical-behavioral-therapy/",
  "/mental-health-programs/family-therapy/": "/therapies/family-therapy/",
  "/mental-health-programs/group-therapy/": "/therapies/group-therapy/",
  "/mental-health-programs/individual-therapy/": "/therapies/individual-therapy/",
  "/mental-health-programs/ptsd-treatment-program/": "/dual-diagnosis/",
  "/privacy-policy/": "/privacy-policy/",
  "/rehab-blog/": "/blog/",
  "/rehab-blog/3-signs-of-depression-in-a-friend/": "/blog/break-the-cycle-of-depression/",
  "/rehab-blog/5-major-signs-of-anxiety/": "/blog/connection-anxiety-substance-addiction/",
  "/rehab-blog/5-signs-of-alcohol-abuse/": "/blog/relationship-between-alcohol-abuse-and-depression/",
  "/rehab-blog/5-symptoms-of-cocaine-abuse/": "/blog/3-long-term-effects-of-cocaine/",
  "/rehab-blog/5-tips-for-morning-anxiety/": "/blog/anxiety-in-recovery-from-addiction/",
  "/rehab-blog/guide-to-stress-management-in-recovery/": "/blog/signs-youre-addicted-to-stress-and-how-to-overcome-it/",
  "/rehab-blog/holistic-therapies-in-outpatient-addiction-treatment/": "/blog/holistic-addiction-treatment-mean-really-better/",
  "/rehab-blog/how-does-outpatient-rehab-work/": "/outpatient/",
  "/rehab-blog/how-to-create-a-mental-health-self-care-routine-that-works/": "/blog/",
  "/rehab-blog/how-to-identify-and-cope-with-triggers-in-recovery-from-addiction/": "/blog/what-triggers-relapse-common-triggers-and-how-to-avoid-them/",
  "/rehab-blog/how-to-support-someone-in-recovery/": "/blog/",
  "/rehab-blog/the-importance-of-aftercare-programs-in-addiction-recovery/": "/blog/3-benefits-of-aftercare-planning/",
  "/rehab-blog/what-is-an-aftercare-program/": "/blog/3-benefits-of-aftercare-planning/",
  "/rehab-blog/why-do-people-relapse/": "/blog/what-triggers-relapse-common-triggers-and-how-to-avoid-them/",
  "/substance-use-treatment/": "/drug-addiction/",
  "/substance-use-treatment/alcohol-addiction-treatment/": "/alcohol-addiction/",
  "/substance-use-treatment/benzo-addiction-treatment/": "/drug-addiction/benzodiazepines/",
  "/substance-use-treatment/cocaine-addiction-treatment/": "/drug-addiction/cocaine/",
  "/substance-use-treatment/fentanyl-addiction-treatment/": "/drug-addiction/fentanyl/",
  "/substance-use-treatment/heroin-addiction-treatment/": "/drug-addiction/opioids/",
  "/substance-use-treatment/marijuana-addiction-treatment/": "/drug-addiction/marijuana/",
  "/substance-use-treatment/meth-addiction-treatment/": "/drug-addiction/methamphetamines/",
  "/substance-use-treatment/opioid-addiction-treatment/": "/drug-addiction/opioids/",
  "/substance-use-treatment/painkiller-addiction-treatment/": "/drug-addiction/opioids/",
  "/substance-use-treatment/polysubstance-abuse-treatment/": "/drug-addiction/",
  "/substance-use-treatment/prescription-drug-addiction-treatment/": "/drug-addiction/prescription-drugs/"
};

// Fixed Business Logic - Pass through unmapped URLs to new domain
async function handleRequest(request) {
  const url = new URL(request.url);
  const pathOnly = url.pathname; // Just the path, no query params
  const queryString = url.search; // Just the query params (includes ?)

  // DEBUG: Initial state
  console.log('=== REQUEST START ===');
  console.log('Original URL:', request.url);
  console.log('Path (no params):', pathOnly);
  console.log('Query string:', queryString);

  // Check REDIRECT_MAP for 1:1 redirects
  console.log('🔍 Checking REDIRECT_MAP for:', pathOnly);
  if (REDIRECT_MAP[pathOnly]) {
    const destination = NEW_DOMAIN + REDIRECT_MAP[pathOnly] + queryString;
    console.log('✅ Found in REDIRECT_MAP, redirecting to:', destination);
    return Response.redirect(destination, 301);
  }

  // If there's a path with a trailing slash and we don't have it, try without the trailing slash
  if (pathOnly.endsWith('/') && REDIRECT_MAP[pathOnly.slice(0, -1)]) {
    const destination = NEW_DOMAIN + REDIRECT_MAP[pathOnly.slice(0, -1)] + queryString;
    console.log('✅ Found in REDIRECT_MAP (no trailing slash), redirecting to:', destination);
    return Response.redirect(destination, 301);
  }

  // No specific redirect found, pass through to new domain with same path + params
  const passThrough = NEW_DOMAIN + pathOnly + queryString;
  console.log('🔄 No specific redirect found, passing through to:', passThrough);
  return Response.redirect(passThrough, 301);
}

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request);
  },
};
