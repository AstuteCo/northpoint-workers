// Configuration Variables
const NEW_DOMAIN = "https://lifeskillsbehavioralhealth.com";

// URLs that should return 410 Gone
const GONE_URLS = [
  // Add URLs here that should return 410
    "/blog/3-year-carf-accreditation/",
    "/blog/4th-annual-bowling-get-together/",
    "/blog/american-academy-of-addiction-psychiatry-conference-december-8-11-2011-scottsdale-az/",
    "/blog/american-academy-of-addiction-psychiatry-national-conference-washington-dc-october-28-2011/",
    "/blog/eating-disorders-a-new-front-in-insurance-fight/",
    "/blog/learn-how-to-handle-holiday-stress-for-those-with-borderline-personality-disorder-while-supporting-florida-bpd-association/",
    "/blog/lifeskills-south-florida-erects-new-residential-living-space/",
    "/blog/lifeskills-south-florida-professionals-weekend-attendees-present-their-work/",
    "/blog/lifeskills-south-florida-professionals-weekend-november-10-13-2011-deerfield-beach-fl/",
    "/blog/monthly-alumni-group/",
    "/blog/new-study-reveals-the-depth-of-self-harm-practices-among-teens/",
    "/blog/new-york-center-for-living-inaugural-gala-october-20-2011/",
    "/blog/out-and-about-in-deerfield-beach-fl/",
    "/blog/out-and-about-in-new-york-city-october-20-2011/",
    "/blog/reel-recovery-film-festival/",
    "/blog/sierra-tucson-gratitude-awards-2011-ft-lauderdale-florida/",
    "/blog/silver-hill-hospital-gala-november-3-2011-cipriani-in-new-york-ny/",
    "/blog/south-florida-iaedp-chapter-holds-holiday-fundraiser-in-boca-raton-fl/",
    "/blog/the-promise-of-mentalization-based-therapy-in-treating-borderline-personality-disorder/",
    "/blog/untreated-bi-polar-disorder-in-adolescents-leads-to-troubled-adulthood/",
    "/blog/upcoming-events/",
    "/blog/valentines-day-open-house/",
    "/blog/why-dont-all-traumatized-people-develop-ptsd/"
];

// 1:1 redirects (path only, no query params considered for matching)
const REDIRECT_MAP = {
  "/": "/",
  "/about-lifeskills-south-florida/": "/about/",
  "/about-lifeskills-south-florida/alum-program/": "/specialty-programs/alum-program/",
  "/about-lifeskills-south-florida/careers/": "/about/careers/",
  "/about-lifeskills-south-florida/our-team/": "/about/leadership/",
  "/about-lifeskills-south-florida/sandbox-be-our-team-2024/": "/about/leadership/",
  "/about-lifeskills-south-florida/testimonials/": "/resources/testimonials/",
  "/addiction-substance-abuse/": "/resources/",
  "/admissions/insurance-verification/": "/paying-for-treatment/",
  "/admissions/marchman-guardianship/": "/blog/what-is-an-emergency-temporary-guardianship/",
  "/admissions/paying-for-treatment/": "/paying-for-treatment/",
  "/awareness/": "/resources/",
  "/blog/": "/resources/?type=post",
  "/client-stories/": "/resources/testimonials/",
  "/co-occurring/": "/resources/",
  "/how-we-treat/": "/treatment/how-we-treat/",
  "/how-we-treat/clinical-pathways/": "/treatment/how-we-treat/clinical-pathways/",
  "/how-we-treat/family-support-program/": "/specialty-programs/family-support-program/",
  "/how-we-treat/jewish-support/": "/specialty-programs/jewish-community-support/",
  "/how-we-treat/premier-diagnostic-insights/": "/treatment/how-we-treat/premier-diagnostic-insights/",
  "/how-we-treat/specialized-treatment-for-veterans/": "/specialty-programs/veterans-support-program/",
  "/how-we-treat/therapies/": "/treatment/how-we-treat/treatment-modalities/",
  "/how-we-treat/therapies/cbt/": "/resources/cognitive-behavioral-therapy/",
  "/how-we-treat/therapies/cpt/": "/resources/cognitive-processing-therapy/",
  "/how-we-treat/therapies/crt/": "/resources/cognitive-remediation-therapy/",
  "/how-we-treat/therapies/dbt-and-ro-dbt/": "/resources/dialectical-behavioral-therapy/",
  "/how-we-treat/therapies/emdr/": "/resources/emdr/",
  "/how-we-treat/therapies/exrp/": "/resources/exposure-and-ritual-prevention-therapy/",
  "/how-we-treat/therapies/medication/": "/resources/psychiatric-evaluation-and-medication-management/",
  "/how-we-treat/therapies/rebt/": "/resources/rational-emotive-behavior-therapy/",
  "/how-we-treat/therapies/recreational-therapy/": "/resources/recreational-therapy/",
  "/how-we-treat/therapies/seeking-safety/": "/resources/seeking-safety/",
  "/how-we-treat/therapies/seeking-safety//": "/resources/seeking-safety/",
  "/outcomes/": "/about/outcomes/",
  "/outcomes/2019-clinical-outcomes/": "/about/outcomes/",
  "/outcomes/2020-clinical-outcomes/": "/about/outcomes/",
  "/outcomes/2021-clinical-outcomes/": "/about/outcomes/",
  "/press-releases/": "/resources/",
  "/programs/": "/levels-of-care/",
  "/programs/deerfieldbeach-residential/": "/locations/deerfield-beach-residential/",
  "/programs/detox-residential/": "/locations/ft-lauderdale-detox-and-residential/",
  "/programs/ftlauderdale-residential/": "/locations/ft-lauderdale-detox-and-residential/",
  "/programs/orlando-outpatient/": "/locations/orlando-outpatient/",
  "/programs/orlando-residential/": "/locations/orlando-residential/",
  "/programs/outpatient/": "/locations/delray-beach-outpatient/",
  "/programs/outpatient/intensive-outpatient-program/": "/levels-of-care/intensive-outpatient-treatment/",
  "/programs/outpatient/partial-hospitalization-program/": "/levels-of-care/partial-hospitalization-program/",
  "/programs/outpatient/transitional-living-program/": "/locations/delray-beach-osceola-village-transitional-living/",
  "/programs/womens-trauma-program/": "/specialty-programs/womens-trauma-program/",
  "/quick-guide-questions-to-ask-when-seeking-mental-health-and-addiction-treatment/": "/treatment/what-we-treat/dual-diagnosis/",
  "/recovery/": "/resources/",
  "/treatment-methods/": "/treatment/how-we-treat/",
  "/treatment/what-we-treat/substance-abuse-disorders/": "/treatment/what-we-treat/substance-use-disorders/",
  "/what-we-treat/": "/treatment/what-we-treat/",
  "/what-we-treat/anxiety-disorders/": "/resources/anxiety-disorders/",
  "/what-we-treat/bipolar-disorder/": "/resources/bipolar-disorder/",
  "/what-we-treat/borderline-personality-disorder/": "/resources/borderline-personality-disorder/",
  "/what-we-treat/depressive-disorders/": "/resources/depressive-disorder/",
  "/what-we-treat/dual-diagnosis/": "/treatment/what-we-treat/dual-diagnosis/",
  "/what-we-treat/obsessive-compulsive-disorder/": "/resources/obsessive-compulsive-disorder/",
  "/what-we-treat/post-traumatic-stress-disorder/": "/resources/ptsd-and-trauma/",
  "/what-we-treat/process-addictions/": "/resources/behavioral-addictions/",
  "/what-we-treat/substance-use-disorder/": "/treatment/what-we-treat/substance-use-disorder/",
  "/what-we-treat/thought-disorders/": "/resources/psychosis/",
  "/what-we-treat/thought-disorders/psychosis/": "/resources/psychosis/",
  "/what-we-treat/thought-disorders/schizoaffective-disorder/": "/resources/schizoaffective-disorder/",
  "/what-we-treat/thought-disorders/schizophrenia/": "/resources/schizophrenia/",
};

// Blog regex pattern
const BLOG_REGEX = /^\/mental-health-blog\/([^\/]+)\/(\d+)\/?$/;

// Fixed Business Logic - Pass through unmapped URLs to new domain
async function handleRequest(request) {
  const url = new URL(request.url);
  const pathOnly = url.pathname; // Just the path, no query params
  const queryString = url.search; // Just the query params (includes ?)
  const hostname = url.hostname;

  // DEBUG: Initial state
  console.log('=== REQUEST START ===');
  console.log('Original URL:', request.url);
  console.log('Hostname:', hostname);
  console.log('Path (no params):', pathOnly);
  console.log('Query string:', queryString);

  // (1) Check if this URL should return 410 Gone
  console.log('🔍 Checking GONE_URLS for:', pathOnly);
  if (GONE_URLS.includes(pathOnly)) {
    console.log('⛔ Found in GONE_URLS, returning 410 Gone');
    return new Response('Gone', { status: 410 });
  }
  
  // Check without trailing slash as well
  if (pathOnly.endsWith('/') && GONE_URLS.includes(pathOnly.slice(0, -1))) {
    console.log('⛔ Found in GONE_URLS (no trailing slash), returning 410 Gone');
    return new Response('Gone', { status: 410 });
  }

  // (2) Check REDIRECT_MAP for 1:1 redirects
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

  // (3) Check if this is a blog URL matching our regex pattern
  const blogMatch = pathOnly.match(BLOG_REGEX);
  if (blogMatch) {
    const [, slug] = blogMatch; // Extract the slug from the first capture group
    const blogDestination = NEW_DOMAIN + "/blog/" + slug + queryString;
    console.log('✅ Matched blog regex, redirecting to:', blogDestination);
    return Response.redirect(blogDestination, 301);
  }

  // (4) No specific redirect found, pass through to new domain with same path + params
  const passThrough = NEW_DOMAIN + pathOnly + queryString;
  console.log('🔄 No specific redirect found, passing through to:', passThrough);
  return Response.redirect(passThrough, 301);
}

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request);
  },
};