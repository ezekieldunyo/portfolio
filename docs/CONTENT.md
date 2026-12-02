# Content – the only source of truth

Everything here was checked against Ezekiel's code and his live sites in November 2026. Use these facts and nothing else. Rewrite the wording to fit the design, but keep the meaning, and keep it plain and specific.

---

## Who he is

- **Name:** Ezekiel Dunyo
- **Role he wants:** junior software developer or full-stack developer
- **Location:** Accra, Ghana
- **Email:** ezekieldunyo204@gmail.com
- **GitHub:** https://github.com/ezekieldunyo
- **LinkedIn:** https://www.linkedin.com/in/ezekiel-dunyo
- **This portfolio (live):** https://portfolio-ezekieldunyo.vercel.app
- **Phone:** do not show it on the website (it's on his CV only).
- **Photo:** `public/img/ezekiel.jpg` (a temporary crop; see `ASSETS.md`).

### Short intro (page description and link previews)
> Full-stack developer in Accra, building secure web apps with PHP, Laravel, React and MySQL.

### First screen (Ezekiel chose this on 1 December 2026)
> Hi, I'm Ezekiel Dunyo
> **I build secure web apps with PHP, Laravel, React and MySQL.**
> Full-stack developer in Accra.

### About (Ezekiel's own story, approved 1 December 2026; keep its facts)
> After high school I wanted a career that could support me and my family. I went to IPMC set on studying cyber security, but the woman I spoke to there told me to learn the basics of web development first. So I enrolled in the NCC Education Level 4 Diploma in Computing, which covered programming, computer systems, networks, databases, web development and maths for computing.
>
> At first I wasn't interested, and I spent my spare time practising cyber security on TryHackMe. Building a frontend project and a database project in class changed my mind. Around the same time I was watching Iman Musa on YouTube and learning HTML, CSS and JavaScript on Codecademy and from his crash courses, with W3Schools, which my tutor at IPMC recommended, as a reference. Later I learnt React the same way, on Codecademy and from Iman Musa's and Bro Code's YouTube channels, and Miraya van Diepen's videos inspired how I approach frontend design.
>
> The moment that hooked me for good was launching a social network and watching real people sign up. Since then I've built full-stack apps in PHP, Laravel, React and MySQL, from a code security scanner to an AI tutoring app, and I still care about making them secure. Along the way I started packaging my projects with Docker, and I moved from plain PHP to Laravel for my final-year project because with plain PHP I had to handle security myself, while Laravel has protection built in for things like CSRF, SQL injection and sessions.
>
> I'm looking for a junior software developer or full-stack role where I can ship real features, learn from experienced engineers and keep growing.

### Education
- **NCC Education Level 5 Diploma in Computing**, IPMC College of Technology, Accra. March 2025 to 2027 (expected). Final-year project: QuickFit Studio.
- **NCC Education Level 4 Diploma in Computing (with Business Management)**, awarded 27 July 2026.

### Skills he can defend in an interview
- **Languages:** PHP, JavaScript, SQL, HTML, CSS
- **Frameworks and libraries:** Laravel, React, Vite, React Router, Tailwind CSS
- **Data:** MySQL, PDO, relational database design
- **Practices:** REST APIs, authentication (sessions and JSON Web Tokens), CSRF protection, prepared statements, secure file uploads, automated tests
- **Tools:** Git, GitHub, GitHub Actions, Docker (used to deploy AI Tutor's API), Vercel, Render, InfinityFree
- **Integrations:** Google Gemini API, GitHub REST API, Paystack

---

## Do not claim

- No numbers of users, visitors, scans or sign-ups. Wavelink had real people sign up, but there is no confirmed count. Say "real people signed up and posted".
- FoodFusion does **not** use Bootstrap (it's custom CSS). Ezekiel's CV wrongly says Bootstrap.
- Wavelink and Lace & Line were built during a CodeAlpha internship (confirmed by Ezekiel on 29 November 2026). Don't add a role title or dates for it until he gives them.
- Don't describe anything as "production-grade", "enterprise", "scalable to millions" or similar.
- Don't mention AI tools in project descriptions unless Ezekiel asks for it.
- QuickFit Studio: no screenshots, repository link, live link or code until after **18 December 2026**.

---

## Projects

Order on the site (suggested; Ezekiel can change it): **SecurePush, AI Tutor, Wavelink, Lace & Line, FoodFusion**, then **QuickFit Studio** as "coming soon". After 18 December, QuickFit moves to the top as the flagship.

### 1. SecurePush
- **One line:** Upload a project and it checks for security problems before you push it to GitHub.
- **Live:** https://securepush.freedev.app
- **Code:** https://github.com/ezekieldunyo/SecurePush
- **Built with:** PHP, MySQL, JavaScript. Talks to the GitHub REST API. Hosted on InfinityFree.
- **What it does:**
  - Accepts a ZIP file or a folder (10 MB at most).
  - Four scanners check the files for: hard-coded secrets (passwords, keys), `.env` files that git doesn't ignore, dangerous files, and common PHP security issues (for example output without escaping).
  - Every finding gets a severity (critical, high, medium, low). Any critical or high finding means the scan **fails**.
  - Saves each scan's result in a MySQL scan history.
  - Can push the scanned project to a GitHub repository using the person's GitHub token.
- **Case study material:**
  - **Pushing without git:** free shared hosting has no git and no shell, so the first version (which ran `git` commands) couldn't push on the live site. Rewritten to use GitHub's Git Data API: upload files as blobs (small text files go inline in the tree request), build the tree in batches, create a commit on top of the existing history, then move the branch. An empty repository gets a first commit so the API accepts the rest. Every API call is checked, so a failure is reported instead of a false "pushed successfully".
  - **Trusting nothing from the browser:** every folder path is resolved with `realpath()` and must be inside the uploads folder, so a request pointing at `../config` is refused. A ZIP is rejected if any entry contains `..`, starts with `/` or a drive letter, has more than 5,000 files, or would unpack to more than 100 MB. The GitHub owner and repository names are checked against GitHub's own naming rules. Errors go to the server log, never to the browser.
  - **Tested on the live site:** harmless "attack" ZIPs (`../../evil.php`, and a Windows-style `a\..\..\evil.php`) and a scan pointing at `../config` were all refused with a 400 error.
  - **Structure:** only the `public` folder is reachable from the web; `backend`, `scanner` and `config` are blocked by `.htaccess` rules.
  - **Next:** a "try a sample project" button so visitors can see a report without uploading their own code.
- **Screenshots:** `public/projects/securepush/` (see `ASSETS.md`).

### 2. AI Tutor
- **One line:** A five-question quiz finds how you learn best, then any topic or textbook page is explained as short cards in that style.
- **Live:** https://ai-tutor-rho-one.vercel.app
- **Code:** https://github.com/ezekieldunyo/AI-TUTOR
- **Built with:** React, Vite, PHP, Google Gemini API. Frontend on Vercel; PHP API in Docker on Render.
- **What it does:**
  - Five-question quiz gives a learning profile: visual, verbal, example-driven or step-by-step, drawn as a chart.
  - Type a topic and get 4–5 cards that build on each other. Upload a PDF and the text is read in the browser, split into passages, one card per passage.
  - Each card has a big idea, key pieces, an analogy and a worked example.
  - Switch learning style at any time; mark cards "This clicked" or "Still confusing".
- **Case study material:**
  - **How it works:** React sends the topic and style to a small PHP API. The API asks Gemini for cards in JSON mode, then keeps only the expected fields and drops anything malformed before sending them on.
  - **Free hosting that falls asleep:** Render's free plan shuts the API down when idle; the first request took 30+ seconds, and the old version hid failures behind placeholder cards. Now the app pings the API when the page opens, says "waking up the server" after 6 seconds, gives Gemini 40 seconds and one retry on a server error, and shows a real error with a Try again button.
  - **Protecting the key and quota:** the Gemini key stays on the server and is sent in a request header, never in the browser or a URL. The API only answers browser requests from the app's own address. Each visitor is limited to 10 requests a minute and 60 an hour, counted by IP in locked files (cross-site requests don't carry session cookies, so a session-based limit didn't work).
- **Screenshots:** `public/projects/ai-tutor/`.

### 3. Wavelink
- **One line:** A social network that real people signed up to and used.
- **Live:** https://wavelink.site.je
- **Code:** https://github.com/ezekieldunyo/CodeAlpha_SocialMediaPlatform
- **Built with:** React 19, Vite, React Router, PHP REST API, MySQL. Hosted on InfinityFree.
- **What it does:** For you and Following feeds; posts with images; likes, comments, reposts, bookmarks; follows; profiles with avatars; suggestions of who to follow. Visitors can read the feed before signing up.
- **Case study material:**
  - **Structure:** the API is split by resource: auth, posts, likes, comments, reposts, bookmarks, follow, users. Prepared statements everywhere, bcrypt password hashing, feeds loaded a page at a time.
  - **Sign-in tokens (JWT), written without a library:** only the one signing algorithm (HS256) is accepted, signatures are compared with `hash_equals` (timing-safe), expired tokens are rejected, and the secret lives in server config.
  - **A post can't be saved twice:** each draft carries a token; if the same draft arrives twice (slow connection, double click), the server returns the existing post. Saving and reading back happen in one transaction, so an error always means "not posted".
  - **Tests:** one script runs every suite against a separate test database, uploads folder and test servers, so tests never touch real data. Suites cover the API and the app end to end (sign-in, posting, uploads, feed, guest view). The repository has 40 commits.
- **Privacy:** the feed shows real people. Screenshots have their names, photos and posts blurred. Don't show unblurred member content.
- **Screenshots:** `public/projects/wavelink/`.

### 4. Lace & Line
- **One line:** An online sneaker shop whose checkout can't be cheated.
- **Live:** https://ezekz.free.nf
- **Code:** https://github.com/ezekieldunyo/codealpha_E-commerce-website-
- **Built with:** HTML, Tailwind CSS, JavaScript, PHP, MySQL. Hosted on InfinityFree.
- **What it does:** 17 products, categories (runners, high tops, trainers, classics, eco), search, product pages with sizes, a cart, customer accounts, checkout and order history.
- **Case study material:**
  - **The problem:** a cart lives in the browser and can be edited, and two people can try to buy the last pair at the same moment.
  - **How an order is placed:** the request must carry the CSRF token (otherwise 403); the server opens a transaction and locks each product row with `SELECT … FOR UPDATE`; it checks stock and takes the **price from the database, ignoring the browser's price**; saves the order and line items, records the price paid, reduces stock; rolls everything back if any step fails.
  - **Around the edges:** passwords hashed; sign-in and registration are rate-limited; `password_verify` runs even for unknown emails to avoid timing leaks; database settings live in a config file kept out of git.
- **Known issue:** one product photo shows a visible Nike logo under the shop's own made-up brand. Ezekiel should replace it on the live shop.
- **Screenshots:** `public/projects/lace-and-line/`.

### 5. FoodFusion
- **One line:** A recipe community with an admin team in charge of what gets published.
- **Live:** https://foodfusion.site.je
- **Code:** https://github.com/ezekieldunyo/FoodFusion
- **Built with:** PHP 8, MySQL (11 related tables), JavaScript, custom CSS. Hosted on InfinityFree.
- **What it does:** members share recipes and rate, comment on, like and bookmark them; browse and search by cuisine, diet and difficulty; culinary and educational resources; cooking events; contact form; admin panel to approve, unapprove or delete recipes, manage users and read messages; dark theme and larger text.
- **Case study material:**
  - **Account security:** hashed passwords; three wrong passwords lock the account for a while (the lock is checked before the password is tested); a fresh session on sign-in; CSRF tokens on every form and every like, bookmark and rating; avatar uploads checked by real file type and saved under random names in a folder where PHP can't run; all output escaped; prepared statements.
  - **The fresh-install bug:** four tables (ratings, bookmarks, likes, comments) used a signed integer type for their links to users and recipes, while the IDs were unsigned, so MySQL refused the foreign keys and a fresh install silently lacked those tables. Fixed the types so all 11 tables are created in one go, and made the upgrade script safe to run twice.
  - **Small touches:** the sign-up popup waits for a third of a scroll or 20 seconds, never covers the cookie banner and stays away for a week once closed; the saved theme and text size apply before the page paints.
- **Screenshots:** `public/projects/foodfusion/`.

### 6. QuickFit Studio (coming soon)
- **One line:** Ezekiel's final-year project: a gym management system for a gym in Accra.
- **Show only:** name, the one line, the stack (Laravel, React, MySQL, Paystack), the four roles (manager, assistant, trainer, member), and "Case study after my project defence in December 2026."
- **Allowed highlight:** online payments are re-checked with Paystack and recorded only once, even if the same confirmation arrives twice.
- **One screenshot now (Ezekiel, 1 December 2026):** the member dashboard (`public/projects/quickfit-studio/01-member-dashboard.webp`) with a "Coming soon" badge in its top-left corner, so visitors see it is still in development. Caption: "Still in development. Names and numbers are demo data."
- **Not yet:** other screenshots, repository, code, test numbers. Revisit after 18 December 2026.
- **After 18 December (Ezekiel, 1 December 2026):** the QuickFit card and case study show real UI screenshots. The rest are already captured in the git-ignored `private/quickfit-studio/` folder (see `docs/ASSETS.md`).

---

## Open questions for Ezekiel (answered 29 November 2026)

1. **CodeAlpha internship: yes.** Ezekiel confirmed that Wavelink and Lace & Line were both built during a CodeAlpha internship. Add an **Experience** section.
   - **Role title (Ezekiel, 29 November 2026):** FullStack Development Intern, CodeAlpha. Use this wording; confirm with Ezekiel whether his certificate writes it "FullStack" or "Full Stack".
   - **Dates (Ezekiel, 29 November 2026):** September to October 2026.
   - **Experience entry:** FullStack Development Intern, CodeAlpha, September to October 2026. Built Wavelink and Lace & Line. Use only the facts in their project sections above.
   - Checked on 29 November 2026: Ezekiel's Gmail has no CodeAlpha offer letter or certificate, only a CodeAlpha "new batch" advert (26 October 2026). The GitHub history shows when the projects were built: Wavelink from 18 September to 1 October 2026, Lace & Line from 22 to 27 September 2026. That is a hint only, not the internship dates.
2. **CV download: done (30 November 2026).** Ezekiel supplied a corrected CV, now `public/resume/Ezekiel_Dunyo_Resume.pdf` (the site calls it a **resume**, not a CV: Ezekiel, 2 December 2026). It doesn't mention Bootstrap, lists the CodeAlpha internship (as "Full-Stack Development Intern", September to October 2026) and has no phone number. The links are in the first screen, the Contact section and the footer.
   - Note: the CV's QuickFit Studio entry gives more detail than this site's QuickFit card does (Inertia, route middleware and authorization policies, signed Paystack webhooks, row locks, a Pest suite running on GitHub Actions). It has no screenshots, repository link or code. Ezekiel approved making this CV public before 18 December (30 November 2026). The rule for the site's own QuickFit card is unchanged.
   - Earlier, superseded:
   - Checked on 29 November 2026 (`Documents/Ezekiel_Dunyo_Developer_CV.pdf`): it still says Bootstrap twice (Skills, Frontend; and FoodFusion's stack line), it doesn't list the CodeAlpha internship, and it shows his **phone number**, which the site must not show. A CV for the website needs those fixed or the phone removed.
3. **Photo: keep the current one.** Ezekiel sent two more selfies and said any of them would do. Both are taken from below, and one has a hand and a bag in front of the face, the other a cap shading half of it. The current photo (`public/img/ezekiel.jpg`) shows his face more clearly, so it stays for now. A straight-on, head-and-shoulders photo with a plain background is still the goal for later.
4. **Domain: the free `*.vercel.app` address for now.** A custom domain maybe later.

Also: Ezekiel is happy for design directions to be mixed. **A. The Stack** stays the base (see `DESIGN.md`).
