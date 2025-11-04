// Configuration Variables
const NEW_DOMAIN = "https://northpointrecovery.com";

// 1:1 redirects (path only, no query params considered for matching)
const REDIRECT_MAP = {
  "/": "/location/lincoln-ne/",
  "/about-us/": "/about/",
  "/about-us/faq/": "/resources/faq/",
  "/addiction-programs/": "/drug-addiction/",
  "/addiction-programs/aftercare-program/": "/aftercare-planning/",
  "/addiction-programs/alcohol-detox/": "/medical-detox/",
  "/addiction-programs/alumni-program/": "/alumni/",
  "/addiction-programs/co-occurring-disorders/": "/dual-diagnosis/",
  "/addiction-programs/drug-detox/": "/medical-detox/",
  "/admissions-at-northpoint-lincoln/": "/admissions-process/",
  "/authorization-to-disclose-health-information/": "/authorization-to-release-information/",
  "/contact-us/": "/contact-us/",
  "/contact-us/careers/": "/about/careers/",
  "/contact-us/verify-insurance/": "/verify-your-insurance/",
  "/facility-tour/": "/location/lincoln-ne/",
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
  "/rehab-blog/3-benefits-of-cognitive-behavioral-therapy/": "/therapies/cognitive-behavioral-therapy/",
  "/rehab-blog/4-benefits-of-an-aftercare-program/": "/aftercare-planning/",
  "/rehab-blog/4-signs-of-heroin-addiction/": "/blog/how-to-break-free-from-heroin-addiction/",
  "/rehab-blog/7-signs-of-alcoholism-in-a-friend/": "/blog/signs-of-alcoholism-in-a-friend/",
  "/rehab-blog/guide-to-repairing-relationships-in-recovery/": "/blog/art-fixing-broken-relationships-youre-sober/",
  "/rehab-blog/how-does-virtual-addiction-treatment-work/": "/blog/",
  "/rehab-blog/how-therapy-can-improve-emotional-regulation/": "/blog/types-of-therapies-for-emotional-regulation-benefits-and-goals/",
  "/rehab-blog/how-to-heal-from-guilt-and-shame-in-recovery/": "/blog/how-shame-and-guilt-fuel-addiction-and-how-to-move-forward/",
  "/rehab-blog/managing-stress-in-recovery-tips-and-advice/": "/blog/signs-youre-addicted-to-stress-and-how-to-overcome-it/",
  "/rehab-blog/page/2/": "/blog/",
  "/rehab-blog/preventing-relapse-in-patients-with-co-occurring-disorders/": "/blog/build-solid-relapse-prevention-plan/",
  "/rehab-blog/signs-of-depression-in-a-loved-one/": "/blog/signs-of-depression-in-addiction-recovery-and-tips-to-cope/",
  "/rehab-blog/the-benefits-of-outpatient-treatment-programs/": "/outpatient/",
  "/rehab-blog/tips-on-how-to-handle-social-anxiety/": "/blog/social-anxiety-substance-abuse-whats-connection/",
  "/rehab-blog/top-5-aftercare-strategies-to-prevent-relapse-after-rehab/": "/blog/3-benefits-of-aftercare-planning/",
  "/substance-use-treatment/": "/drug-addiction/",
  "/substance-use-treatment/alcohol-addiction-treatment/": "/alcohol-addiction/",
  "/substance-use-treatment/benzo-addiction-treatment/": "/drug-addiction/benzodiazepines/",
  "/substance-use-treatment/cocaine-addiction-treatment/": "/drug-addiction/cocaine/",
  "/substance-use-treatment/ecstasy-addiction-treatment/": "/drug-addiction/",
  "/substance-use-treatment/fentanyl-addiction-treatment/": "/drug-addiction/fentanyl/",
  "/substance-use-treatment/heroin-addiction-treatment/": "/drug-addiction/marijuana/",
  "/substance-use-treatment/marijuana-addiction-treatment/": "/drug-addiction/marijuana/",
  "/substance-use-treatment/meth-addiction-treatment/": "/drug-addiction/methamphetamines/",
  "/substance-use-treatment/opioid-addiction-treatment/": "/drug-addiction/opioids/",
  "/substance-use-treatment/painkiller-addiction-treatment/": "/drug-addiction/opioids/",
  "/substance-use-treatment/polysubstance-abuse-treatment/": "/drug-addiction/",
  "/substance-use-treatment/prescription-drug-addiction-treatment/": "/drug-addiction/prescription-drugs/",
  "/patient-care-team/": "/location/lincoln-ne/patient-care-team/"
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
