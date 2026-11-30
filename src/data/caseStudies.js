// The case study text for each project page, keyed by the project's slug.
// Every fact comes from docs/CONTENT.md ("What it does" and "Case study material"),
// rewritten in Ezekiel's own voice. Nothing here goes beyond what that file says.
//
// features: the "What it does" list.
// sections: each has a title and blocks. A block is either
//   - a string: one paragraph, or
//   - { list: [...] }: a bulleted list, or { list: [...], ordered: true } for steps in order.
// Text inside `backticks` is shown as code.
export const caseStudies = {
  securepush: {
    features: [
      'Accepts a ZIP file or a folder, up to 10 MB.',
      "Four scanners check the files for hard-coded secrets (passwords, keys), `.env` files that git doesn't ignore, dangerous files, and common PHP security issues, such as output without escaping.",
      'Every finding gets a severity: critical, high, medium or low. Any critical or high finding means the scan fails.',
      "Saves each scan's result in a MySQL scan history.",
      "Can push the scanned project to a GitHub repository, using the person's GitHub token.",
    ],
    sections: [
      {
        title: 'Pushing to GitHub without git',
        blocks: [
          "Free shared hosting has no git and no shell, so my first version, which ran `git` commands, couldn't push from the live site. I rewrote it to use GitHub's Git Data API:",
          {
            ordered: true,
            list: [
              'Upload the files as blobs. Small text files go inline in the tree request instead.',
              'Build the tree in batches.',
              'Create a commit on top of the existing history.',
              'Move the branch to the new commit.',
            ],
          },
          'An empty repository gets a first commit so the API accepts the rest. Every API call is checked, so a failure is reported instead of a false "pushed successfully".',
        ],
      },
      {
        title: 'Trusting nothing from the browser',
        blocks: [
          'Every folder path is resolved with `realpath()` and must be inside the uploads folder, so a request pointing at `../config` is refused.',
          'A ZIP is rejected if any entry contains `..`, starts with `/` or a drive letter, has more than 5,000 files, or would unpack to more than 100 MB.',
          "The GitHub owner and repository names are checked against GitHub's own naming rules. Errors go to the server log, never to the browser.",
        ],
      },
      {
        title: 'Tested on the live site',
        blocks: [
          'I tried harmless "attack" ZIPs (`../../evil.php`, and a Windows-style `a\\..\\..\\evil.php`) and a scan pointing at `../config`. The live site refused all of them with a 400 error.',
        ],
      },
      {
        title: 'How the code is laid out',
        blocks: [
          'Only the `public` folder can be reached from the web. The `backend`, `scanner` and `config` folders are blocked by `.htaccess` rules.',
        ],
      },
      {
        title: "What's next",
        blocks: ['A "try a sample project" button, so visitors can see a report without uploading their own code.'],
      },
    ],
  },

  'ai-tutor': {
    features: [
      'A five-question quiz gives you a learning profile (visual, verbal, example-driven or step-by-step), drawn as a chart.',
      'Type a topic and get 4–5 cards that build on each other. Upload a PDF and the text is read in the browser and split into passages, with one card per passage.',
      'Each card has a big idea, key pieces, an analogy and a worked example.',
      'Switch learning style at any time, and mark cards "This clicked" or "Still confusing".',
    ],
    sections: [
      {
        title: 'How it works',
        blocks: [
          'React sends the topic and the learning style to a small PHP API. The API asks Gemini for cards in JSON mode, then keeps only the expected fields and drops anything malformed before sending the cards on.',
        ],
      },
      {
        title: 'Free hosting that falls asleep',
        blocks: [
          "Render's free plan shuts the API down when it's idle. The first request took 30 seconds or more, and the old version hid failures behind placeholder cards. Now:",
          {
            list: [
              'the app pings the API as soon as the page opens',
              'after 6 seconds it says "waking up the server"',
              'Gemini gets 40 seconds, and one retry on a server error',
              'if it still fails, you see a real error with a Try again button.',
            ],
          },
        ],
      },
      {
        title: 'Protecting the key and the quota',
        blocks: [
          "The Gemini key stays on the server and is sent in a request header, never in the browser or in a URL. The API only answers browser requests from the app's own address.",
          "Each visitor is limited to 10 requests a minute and 60 an hour, counted by IP address in locked files. Cross-site requests don't carry session cookies, so a limit based on sessions didn't work.",
        ],
      },
    ],
  },

  wavelink: {
    features: [
      'Real people signed up and posted.',
      '"For you" and "Following" feeds.',
      'Posts with images, plus likes, comments, reposts and bookmarks.',
      'Follows, profiles with avatars, and suggestions of who to follow.',
      'Visitors can read the feed before signing up.',
    ],
    sections: [
      {
        title: 'How the API is organised',
        blocks: [
          'The API is split by resource: auth, posts, likes, comments, reposts, bookmarks, follow and users. It uses prepared statements everywhere and bcrypt password hashing, and feeds load a page at a time.',
        ],
      },
      {
        title: 'Sign-in tokens (JWT), written without a library',
        blocks: [
          {
            list: [
              'Only one signing algorithm (HS256) is accepted.',
              'Signatures are compared with `hash_equals`, which is timing-safe: it takes the same time whether they match or not.',
              'Expired tokens are rejected.',
              'The secret lives in the server config.',
            ],
          },
        ],
      },
      {
        title: "A post can't be saved twice",
        blocks: [
          'Each draft carries a token. If the same draft arrives twice (on a slow connection, or after a double click), the server returns the post that already exists.',
          'Saving and reading back happen in one transaction, so an error always means "not posted".',
        ],
      },
      {
        title: 'Tests',
        blocks: [
          'One script runs every test suite against a separate test database, uploads folder and test servers, so tests never touch real data.',
          'The suites cover the API and the app end to end: sign-in, posting, uploads, the feed and the guest view. The repository has 40 commits.',
        ],
      },
    ],
  },

  'lace-and-line': {
    features: [
      '17 products in five categories: runners, high tops, trainers, classics and eco.',
      'Search, and product pages with sizes.',
      'A cart, customer accounts, checkout and order history.',
    ],
    sections: [
      {
        title: 'The problem',
        blocks: [
          'A cart lives in the browser, where it can be edited. And two people can try to buy the last pair at the same moment.',
        ],
      },
      {
        title: 'How an order is placed',
        blocks: [
          {
            ordered: true,
            list: [
              "The request must carry the CSRF token, or it's refused with a 403 error.",
              'The server opens a transaction and locks each product row with `SELECT … FOR UPDATE`.',
              'It checks the stock, and takes the price from the database, ignoring the price the browser sent.',
              'It saves the order and its line items, records the price paid and reduces the stock.',
              'If any step fails, everything is rolled back.',
            ],
          },
        ],
      },
      {
        title: 'Around the edges',
        blocks: [
          'Passwords are hashed, and sign-in and registration are rate-limited.',
          "`password_verify` runs even for an email that doesn't exist, so response times don't reveal which emails have accounts.",
          'Database settings live in a config file kept out of git.',
        ],
      },
    ],
  },

  foodfusion: {
    features: [
      'Members share recipes, and rate, comment on, like and bookmark them.',
      'Browse and search by cuisine, diet and difficulty.',
      'Culinary and educational resources, cooking events and a contact form.',
      'An admin panel to approve, unapprove or delete recipes, manage users and read messages.',
      'A dark theme and larger text.',
    ],
    sections: [
      {
        title: 'Account security',
        blocks: [
          {
            list: [
              'Passwords are hashed.',
              'Three wrong passwords lock the account for a while. The lock is checked before the password is tested.',
              'Signing in starts a fresh session.',
              'CSRF tokens protect every form, and every like, bookmark and rating.',
              "Avatar uploads are checked by their real file type and saved under random names, in a folder where PHP can't run.",
              'All output is escaped, and every query uses prepared statements.',
            ],
          },
        ],
      },
      {
        title: 'The fresh-install bug',
        blocks: [
          'Four tables (ratings, bookmarks, likes and comments) used a signed integer type for their links to users and recipes, while the IDs were unsigned. MySQL refused those foreign keys, so a fresh install silently lacked the four tables.',
          'I fixed the types so all 11 tables are created in one go, and made the upgrade script safe to run twice.',
        ],
      },
      {
        title: 'Small touches',
        blocks: [
          'The sign-up popup waits for a third of a scroll or 20 seconds, never covers the cookie banner, and stays away for a week once closed.',
          'The saved theme and text size are applied before the page paints.',
        ],
      },
    ],
  },
}
