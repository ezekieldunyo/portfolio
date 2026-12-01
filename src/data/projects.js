// The projects, in the order they appear on the site. Every fact here comes from
// docs/CONTENT.md, and every image from public/projects/ (see docs/ASSETS.md).
//
// images: all screenshots, in order. `crop` is the visible shape when the image is
//   shown in a frame (width / height). Some pages are short, so their screenshot has
//   empty white space at the bottom; the crop hides it. Without a crop, the whole image shows.
// cover: which screenshot the homepage shows.
// Step 4 adds the case study text.
export const projects = [
  {
    slug: 'securepush',
    name: 'SecurePush',
    oneLine: 'Upload a project and it checks for security problems before you push it to GitHub.',
    live: 'https://securepush.freedev.app',
    code: 'https://github.com/ezekieldunyo/SecurePush',
    stack: ['PHP', 'MySQL', 'JavaScript', 'GitHub REST API'],
    hosting: 'InfinityFree',
    cover: '/projects/securepush/02-report.webp',
    images: [
      { src: '/projects/securepush/01-upload.webp', alt: 'SecurePush upload screen: choose a ZIP file or a folder, name the project, then upload and scan.' },
      { src: '/projects/securepush/02-report.webp', alt: 'SecurePush scan report for a demo project: the scan failed, with counts by severity and findings such as a hard-coded password and unescaped output.' },
      { src: '/projects/securepush/03-mobile.webp', alt: 'SecurePush upload screen on a phone.', phone: true },
    ],
  },
  {
    slug: 'ai-tutor',
    name: 'AI Tutor',
    oneLine: 'A five-question quiz finds how you learn best, then any topic or textbook page is explained as short cards in that style.',
    live: 'https://ai-tutor-rho-one.vercel.app',
    code: 'https://github.com/ezekieldunyo/AI-TUTOR',
    stack: ['React', 'Vite', 'PHP', 'Google Gemini API'],
    hosting: 'Vercel (frontend), Render with Docker (PHP API)',
    cover: '/projects/ai-tutor/03-cards.webp',
    images: [
      { src: '/projects/ai-tutor/01-landing.webp', alt: 'AI Tutor landing page: "Same concept, explained the way your brain actually takes it in."', crop: '16 / 7.6' },
      { src: '/projects/ai-tutor/02-quiz.webp', alt: 'AI Tutor learning-style quiz, question 1 of 5.' },
      { src: '/projects/ai-tutor/03-cards.webp', alt: 'AI Tutor showing a "mostly visual" learning profile chart and the first card explaining how a car engine works.', crop: '16 / 6.6' },
      { src: '/projects/ai-tutor/04-mobile.webp', alt: 'AI Tutor landing page on a phone.', phone: true },
    ],
  },
  {
    slug: 'wavelink',
    name: 'Wavelink',
    oneLine: 'A social network that real people signed up to and used.',
    live: 'https://wavelink.site.je',
    code: 'https://github.com/ezekieldunyo/CodeAlpha_SocialMediaPlatform',
    stack: ['React 19', 'Vite', 'React Router', 'PHP REST API', 'MySQL'],
    hosting: 'InfinityFree',
    internship: true, // built during the CodeAlpha internship
    privacyNote: "Members' names, photos and posts are blurred to protect their privacy.",
    cover: '/projects/wavelink/01-feed.webp',
    images: [
      { src: '/projects/wavelink/01-feed.webp', alt: 'Wavelink "For you" feed with the sign-up panel. Members\' names, photos and posts are blurred.' },
      { src: '/projects/wavelink/02-mobile.webp', alt: 'Wavelink feed on a phone, with member content blurred.', phone: true },
      { src: '/projects/wavelink/03-signup.webp', alt: 'Wavelink create-account screen.' },
    ],
  },
  {
    slug: 'lace-and-line',
    name: 'Lace & Line',
    oneLine: "An online sneaker shop whose checkout can't be cheated.",
    live: 'https://ezekz.free.nf',
    code: 'https://github.com/ezekieldunyo/codealpha_E-commerce-website-',
    stack: ['HTML', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL'],
    hosting: 'InfinityFree',
    internship: true, // built during the CodeAlpha internship
    cover: '/projects/lace-and-line/01-home.webp',
    // 02-collection.webp is left out on purpose: one shoe in it shows a Nike logo (docs/ASSETS.md).
    images: [
      { src: '/projects/lace-and-line/01-home.webp', alt: 'Lace & Line homepage featuring the "apex orbit runner" sneaker.' },
      { src: '/projects/lace-and-line/03-product.webp', alt: 'Lace & Line product page for the "mono stride low", with price, sizes and a Buy now button.' },
      { src: '/projects/lace-and-line/04-mobile.webp', alt: 'Lace & Line homepage on a phone.', phone: true },
    ],
  },
  {
    slug: 'foodfusion',
    name: 'FoodFusion',
    oneLine: 'A recipe community with an admin team in charge of what gets published.',
    live: 'https://foodfusion.site.je',
    code: 'https://github.com/ezekieldunyo/FoodFusion',
    stack: ['PHP 8', 'MySQL', 'JavaScript', 'Custom CSS'],
    hosting: 'InfinityFree',
    cover: '/projects/foodfusion/01-home.webp',
    images: [
      { src: '/projects/foodfusion/01-home.webp', alt: 'FoodFusion homepage: "Explore the World Through Every Bite", over a photo of plated dishes.' },
      { src: '/projects/foodfusion/02-recipes.webp', alt: 'FoodFusion recipe collection with search and filters.' },
      { src: '/projects/foodfusion/03-resources.webp', alt: 'FoodFusion culinary resources: recipe cards and tutorials.' },
      { src: '/projects/foodfusion/04-mobile.webp', alt: 'FoodFusion homepage on a phone.', phone: true },
    ],
  },
]

// The three screenshots stacked on the homepage's first screen, from back to front.
// Kept here (not in Intro.jsx) so the build script can preload them too.
export const heroStack = [
  { slug: 'lace-and-line', src: '/projects/lace-and-line/01-home.webp' },
  { slug: 'ai-tutor', src: '/projects/ai-tutor/01-landing.webp' },
  { slug: 'securepush', src: '/projects/securepush/02-report.webp' },
]
// How wide they are on the page, for the browser to pick the right image size.
export const heroStackSizes = '(min-width: 1024px) 620px, 88vw'

// Shown last as "coming soon" until after Ezekiel's project defence on 18 December 2026.
// Only what docs/CONTENT.md allows: one screenshot (Ezekiel's decision, 1 December 2026),
// but no repository, live link or code yet.
export const quickFit = {
  name: 'QuickFit Studio',
  cover: {
    src: '/projects/quickfit-studio/01-member-dashboard.webp',
    alt: "QuickFit Studio member dashboard for a demo member: a welcome banner, her monthly plan with 20 days left, buttons to renew online with Paystack, a workout streak and notifications.",
  },
  oneLine: 'My final-year project: a gym management system for a gym in Accra.',
  stack: ['Laravel', 'React', 'MySQL', 'Paystack'],
  roles: ['manager', 'assistant', 'trainer', 'member'],
  highlight: 'Online payments are re-checked with Paystack and recorded only once, even if the same confirmation arrives twice.',
  note: 'Case study after my project defence in December 2026.',
}

export function findProject(slug) {
  return projects.find((project) => project.slug === slug)
}

// Finds the details (alt text, crop) of one of a project's screenshots.
export function findImage(project, src) {
  return project.images.find((image) => image.src === src)
}

// "https://securepush.freedev.app" → "securepush.freedev.app", for the address bar in a screenshot frame.
export function hostOf(url) {
  return new URL(url).host
}
