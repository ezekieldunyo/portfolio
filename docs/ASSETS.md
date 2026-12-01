# Assets

All screenshots were taken from the live sites on 29 November 2026. Desktop shots are 1440×900 at 2× (saved at 2400 px wide), and mobile shots are iPhone 13 size at 3×. All are WebP. Make smaller versions for `srcset` during the build; keep these originals.

## Photo

| File | Notes |
|---|---|
| `public/img/ezekiel.jpg` | Crop of a casual photo (540×620). Kept on 29 November 2026: it's clearer than the two selfies Ezekiel sent as alternatives. Replace later with a straight-on, head-and-shoulders photo with a slight smile and plain background when Ezekiel has one. |
| `public/img/ezekiel-avatar.jpg` | 96×96 square crop of `ezekiel.jpg` (head), used as the round icon beside the name in the header. Made on 30 November 2026 with sharp: crop 320×320 from x 115, y 0, then resize. Remake it if the main photo changes. |

## SecurePush – `public/projects/securepush/`

| File | Shows | Notes |
|---|---|---|
| `01-upload.webp` | Upload screen: ZIP or folder, project name, Upload & scan button | Dark theme |
| `02-report.webp` | Full scan report for a demo project: FAIL, severity counts, findings (hard-coded password, missing .gitignore, unescaped output) | Tall image (2400×2735). Crop for the homepage; show whole on the case study. The demo project was a test file made for this screenshot. |
| `03-mobile.webp` | Upload screen on a phone | |

## AI Tutor – `public/projects/ai-tutor/`

| File | Shows | Notes |
|---|---|---|
| `01-landing.webp` | Landing page: "Same concept, explained the way your brain actually takes it in." | Strongest first image |
| `02-quiz.webp` | Learning-style quiz, question 1 of 5 | |
| `03-cards.webp` | Learning profile chart + a card for "how a car engine works" | Shows the main feature |
| `04-mobile.webp` | Landing page on a phone | |

## Wavelink – `public/projects/wavelink/`

| File | Shows | Notes |
|---|---|---|
| `01-feed.webp` | For you feed with the sign-up panel | Members' names, photos and posts are **blurred on purpose** (privacy). Say so in a small caption. |
| `02-mobile.webp` | Feed on a phone | Blurred the same way |
| `03-signup.webp` | Create-account screen | No personal data |

Better later: Ezekiel posts from his own demo account, and those posts are captured unblurred.

## Lace & Line – `public/projects/lace-and-line/`

| File | Shows | Notes |
|---|---|---|
| `01-home.webp` | Homepage hero: "apex orbit runner" | Strongest first image |
| `02-collection.webp` | Product grid with prices | **One shoe shows a Nike logo.** Fix it on the live shop, then retake, or avoid this shot. |
| `03-product.webp` | Product page "mono stride low": price, sizes, Buy now | |
| `04-mobile.webp` | Homepage on a phone | |

## FoodFusion – `public/projects/foodfusion/`

| File | Shows | Notes |
|---|---|---|
| `01-home.webp` | Homepage hero over a food photo | Strongest first image |
| `02-recipes.webp` | Recipe collection with search and filters | |
| `03-resources.webp` | Culinary resources: recipe cards and tutorials | |
| `04-mobile.webp` | Homepage on a phone | |

## QuickFit Studio

On the site now (Ezekiel's decision, 1 December 2026): only `public/projects/quickfit-studio/01-member-dashboard.webp` (2880×1800, WebP quality 82, made from the PNG below), shown with a "Coming soon" badge. No other images until after 18 December 2026.

Screenshots are ready and waiting in `private/quickfit-studio/` (captured 1 December 2026 from the local app at gym-management.test, logged in with the seeded demo accounts). That folder is **git-ignored and outside `public/`**, so the images never reach GitHub or a build. After 18 December: convert the ones Ezekiel picks to WebP, move them to `public/projects/quickfit-studio/`, and add them to this table.

| File (PNG, 2880×1800; mobile 1170×2532) | Shows | Notes |
|---|---|---|
| `01-member-dashboard.png` | Member's "My Membership" page: greeting, plan and days left, renew online, streak, notifications | Best cover candidate |
| `02-member-training.png` | Member's training plan | |
| `03-member-payments.png` | Member's payments and receipts | |
| `04-member-dashboard-mobile.png` | Member dashboard on a phone | |
| `05-manager-dashboard.png` | Manager dashboard: member counts by status, income | Income shows GH₵ 0.00 for today/week/month (demo data dates). Retake with fresh demo data if used |
| `06-manager-reports.png` | Reports & Analytics | |
| `07-manager-renewals.png` | Renewals & Reminders | |
| `08-trainer-dashboard.png` | Trainer dashboard | |
| `09-front-desk.png` | Assistant's front desk: find a member to check in | Mostly empty (no check-ins today); search hint shows a sample phone number |

All names, numbers and phone numbers are seeded demo data, not real members.

## Retaking screenshots

If a live site changes, retake with the same sizes so everything matches: Playwright, viewport 1440×900, `deviceScaleFactor: 2`, cookie banners and popups hidden, then WebP at quality 80–85.

## Made for the site

| File | Notes |
|---|---|
| `public/favicon.svg` | Browser tab icon: "ED" on ink with a cobalt dot |
| `public/apple-touch-icon.png` | Phone home-screen icon, made from the favicon by `npm run share-images` |
| `public/og/*.png` | Link-preview pictures (1200×630), one per page, made by `npm run share-images`. Remake them after changing a project's name, one line or cover screenshot |
| `public/sizes/` | Smaller copies of every screenshot, made automatically before `dev` and `build`. Not committed |
