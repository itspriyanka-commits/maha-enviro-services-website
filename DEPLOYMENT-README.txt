MAHA ENVIRO SERVICES — VERCEL DEPLOYMENT PACKAGE
================================================

This package is prepared for:
- Vercel (static website + Node.js serverless API routes)
- Google Apps Script MailApp (sends emails from the Google account that owns the script)
- Recipient: designs@mahaenviroservices.com

IMPORTANT
---------
The website and API code are prepared, but email delivery is NOT active until the client deploys and authorizes the Google Apps Script mailer and the two Vercel environment variables are configured. Do not hand the website over as tested until a test enquiry and a test career application with its resume attachment are received.

ACCOUNT OWNERSHIP
-----------------
Prefer that the client owns the Vercel project and Google Apps Script deployment. The client can invite you to the Vercel project with the access needed to deploy and configure it. Do not ask the client to send their Google password. Do not place the shared secret in website HTML, JavaScript, GitHub, or this ZIP.

PART 1 — CLIENT SETS UP THE GOOGLE APPS SCRIPT MAILER
----------------------------------------------------
1. The client signs in to the Google Workspace account that should send the messages. Prefer designs@mahaenviroservices.com if it can access Apps Script.
2. Open https://script.google.com/ and create a New project.
3. Open this package's apps-script/Code.gs file and copy all its contents into the Apps Script editor, replacing the starter code.
4. In Apps Script, open Project Settings (gear icon).
5. Under Script Properties, add:
   Property: MES_SHARED_SECRET
   Value: a long random secret (at least 32 characters). Keep it private.
6. Save the project.
7. Choose Deploy > New deployment.
8. Select type: Web app.
9. Execute as: Me (the account that owns the script).
10. Who has access: Anyone.
11. Click Deploy and approve the requested Google permissions.
12. Copy the Web app URL ending in /exec. The URL is private configuration; do not paste it into website HTML or GitHub.

The client should enter the Apps Script URL and the same secret into Vercel's Environment Variables. They do not need to share their Google password. If you are configuring Vercel for them, have them enter the values directly or share them through a secure method—not a public repository or public chat.

PART 2 — DEPLOY THE WEBSITE TO VERCEL
-------------------------------------
1. Put the CONTENTS of this ZIP (not the ZIP file itself) into the root of a GitHub repository. The api/, lib/, apps-script/, assets/, css/ and js/ folders must stay at the repository root.
2. Open https://vercel.com/ and sign in. Ideally use a Vercel team/project owned by the client; the client can invite you to it.
3. Choose Add New > Project and import the GitHub repository.
4. Framework Preset: Other.
5. Root Directory: ./ (repository root).
6. No build command is required for this static HTML website. Leave the build command blank. Do not set a separate output directory; keep the project root as the static output.
7. Deploy.

Vercel automatically creates these same-origin API routes from the api/ folder:
- POST /api/enquiry
- POST /api/career

The static pages are served from the repository root. Do not move the api/ or lib/ folders into a public/ folder.

PART 3 — ADD VERCEL ENVIRONMENT VARIABLES
-----------------------------------------
In the Vercel project, open Settings > Environment Variables. Add both variables for Production (and Preview if you will test preview deployments):

APPS_SCRIPT_URL = the client's Google Apps Script Web App URL ending in /exec
MES_SHARED_SECRET = the exact same secret saved in Apps Script Script Properties

Save the variables and redeploy the project so the serverless functions receive them. These variables must remain server-side; never add a VITE_ or NEXT_PUBLIC_ prefix.

PART 4 — CONNECT THE NAMECHEAP DOMAIN
------------------------------------
1. In Vercel, open the project > Settings > Domains.
2. Add mahaenviroservices.com and www.mahaenviroservices.com.
3. Vercel will show the DNS records required for this project. Use the exact values displayed in the Vercel dashboard.
4. In Namecheap, open Domain List > Manage > Advanced DNS > Host Records.
5. Add or update only the website records requested by Vercel. Commonly the apex (@) uses an A record and www uses a CNAME, but follow the exact values Vercel displays.
6. Do NOT change nameservers unless there is a specific approved reason. Do NOT delete Google Workspace MX, SPF, DKIM, DMARC, or Google verification records. Website DNS changes must not disrupt the client's email.
7. Return to Vercel and wait for domain verification and HTTPS provisioning.

Before editing DNS, take screenshots or export the current Namecheap DNS records. If an existing @ or www record conflicts with Vercel's requested record, replace only that website record after confirming it is not used by another service. Preserve all mail-related records.

PART 5 — TEST BEFORE CLIENT HANDOVER
------------------------------------
1. Open the Vercel preview URL and submit a test enquiry using an email address you control.
2. Confirm the message arrives at designs@mahaenviroservices.com.
3. Reply to the test email and confirm Reply-To points to the test submitter's address.
4. Submit a test career application with a small PDF resume (3 MB maximum).
5. Confirm the career email arrives and the resume attachment opens correctly.
6. Test invalid email, missing required fields, unsupported resume types and a resume larger than 3 MB.
7. Check the website on mobile and desktop.

EMAIL BEHAVIOUR
----------------
- Enquiry subject: Website enquiry: [name] - [service]
- Career subject: Career application: [name] - [position]
- Both go to designs@mahaenviroservices.com.
- The sender is the Google account that owns/runs the Apps Script deployment. Replies go to the visitor's email via Reply-To.
- Career resumes are attached to the career email. Maximum resume size is 3 MB.
- No separate Resend account or Resend API key is used.

COSTS AND LIMITS
----------------
- Vercel offers a Hobby plan with usage limits and eligibility terms. Check the current plan terms before using it for a client/business website; commercial usage may require a paid plan.
- Google Apps Script MailApp uses the account's daily email quota. Quotas can change and account/trial restrictions may apply.
- Vercel Functions have request/response size and execution limits. The career route accepts resumes up to 3 MB; the Base64 request is approximately 4 MB and must remain below Vercel's 4.5 MB request-body limit.
- This package does not promise unlimited or guaranteed email delivery. Monitor Apps Script Executions and the Google account's mail quota.

SECURITY / PRIVACY NOTES
------------------------
- Do not put MES_SHARED_SECRET or APPS_SCRIPT_URL in browser JavaScript or HTML.
- Keep the Apps Script deployment URL and secret private.
- Form data and applicant resumes are emailed to the business inbox. The package does not create a separate searchable database.
- Add an appropriate privacy notice and retention process for job applicants before public launch.
- The package includes a basic hidden honeypot field, but this is not a complete anti-spam system. Consider adding a CAPTCHA/Turnstile-compatible solution if spam becomes an issue.

FILES
-----
- index.html, about.html, services.html, products.html, contact.html, careers.html: website pages
- api/enquiry.js: Vercel enquiry endpoint
- api/career.js: Vercel career endpoint
- lib/form-mailer.js: shared server-side validation and Google Apps Script forwarding
- js/forms.js: browser-side form handling
- apps-script/Code.gs: Google Apps Script email sender
