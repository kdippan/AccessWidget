# FINAL RELEASE CANDIDATE + LAUNCH READINESS AUDIT

## Accessibility AI Widget

You are now the **Release Engineer, Senior QA Engineer, DevOps Engineer, Security Reviewer, and Maintainer** responsible for preparing this Accessibility AI Widget for its first real public production release.

All previous production audits should already have been performed.

Your job now is NOT to add random features.

Your job is to determine whether the **exact code that will be released** is safe, stable, reproducible, documented, versioned, and ready for public deployment.

Follow:

**FREEZE → CLEAN → VERIFY → TEST → BUILD → PACKAGE → RELEASE-CHECK → DEPLOY-CHECK → SMOKE TEST → FINAL VERDICT**

---

# 1. RELEASE FREEZE

Before making changes:

* Inspect current Git status.
* Inspect current branch.
* Inspect recent commits.
* Identify uncommitted changes.
* Identify untracked files.
* Identify generated files.
* Identify temporary files.
* Identify unfinished features.
* Identify TODO/FIXME items.
* Identify experimental code.
* Identify debug code.

Do NOT introduce new product features during this audit.

Only make changes required for:

* correctness
* security
* accessibility
* reliability
* release integrity
* documentation
* deployment
* packaging
* compliance with the existing product design

---

# 2. GIT REPOSITORY HYGIENE

Check:

* correct repository
* correct branch
* clean working tree where appropriate
* no secrets
* no credentials
* no temporary files
* no build artifacts that should not be committed
* no `.env` files containing secrets
* correct `.gitignore`

Search Git history where practical for accidentally committed secrets.

Do not print secret values.

If a real secret has ever been committed, flag it as a release blocker and explain that the credential should be rotated.

---

# 3. VERSIONING

Determine the project's current versioning strategy.

Check:

* `package.json`
* package metadata
* Git tags
* GitHub releases
* changelog
* documentation

Ensure the release version is consistent.

If semantic versioning is appropriate:

`MAJOR.MINOR.PATCH`

Determine the correct release type based on actual changes.

Do not arbitrarily change the version.

---

# 4. RELEASE IDENTITY

Determine:

* product name
* package name if applicable
* version
* repository
* production URL
* documentation URL
* issue tracker
* license

Ensure these are consistent throughout:

* application
* README
* package metadata
* documentation
* GitHub
* deployment configuration

Do not invent URLs.

---

# 5. PACKAGE / DISTRIBUTION AUDIT

If this widget is distributed as an npm/package/script:

Inspect:

* package name
* version
* description
* keywords
* repository
* homepage
* bugs URL
* license
* author/maintainer
* files included in package
* entry points
* module formats
* TypeScript declarations
* exports
* peer dependencies
* dependencies
* package size

Run the package's actual packaging command.

Inspect the resulting package.

Make sure it contains:

* required production files
* required CSS
* required JS
* types if applicable
* documentation where appropriate
* license

Make sure it does NOT contain:

* `.env`
* secrets
* development artifacts
* source caches
* test credentials
* unnecessary large files

---

# 6. EMBEDDABLE WIDGET DISTRIBUTION

If the widget is embedded through a script such as:

```html
<script src="..."></script>
```

verify:

* production URL
* HTTPS
* stable URL
* versioned assets where appropriate
* cache behavior
* loading behavior
* failure behavior
* initialization behavior
* duplicate initialization handling

Test:

```html
<script src="WIDGET_URL"></script>
```

on a clean HTML page.

Then test with:

* React
* Next.js
* Vue
* plain HTML
* Tailwind
* Bootstrap
* aggressive CSS reset

where practical.

---

# 7. SCRIPT LOADING

Test:

* normal loading
* `defer`
* async loading where supported
* slow network
* failed script
* duplicate script inclusion
* widget initialization before DOM ready
* widget initialization after DOM ready

Verify that failure of the widget does not break the host website.

---

# 8. PRODUCTION BUILD REPRODUCIBILITY

Perform a completely clean production build.

Recommended process:

1. Remove generated build artifacts.
2. Install dependencies from lockfile.
3. Build from clean state.
4. Run tests.
5. Start production server.
6. Perform smoke tests.

The build should be reproducible.

Document any required environment variables.

---

# 9. ENVIRONMENT CONFIGURATION

Separate:

* development
* test
* staging
* production

Verify:

* production API endpoints
* production AI provider
* production database if applicable
* production domain
* production CORS
* production secrets

Ensure:

* no localhost references
* no staging URLs
* no development API keys
* no test credentials

---

# 10. PRODUCTION CONFIGURATION

Audit:

* HTTPS
* DNS
* CDN
* caching
* compression
* security headers
* CORS
* rate limits
* API routes
* environment variables
* redirects
* rewrites

Verify the deployed configuration matches the application.

---

# 11. RELEASE ARTIFACT INSPECTION

Inspect the actual generated production artifact.

Look for:

* secrets
* API keys
* debug code
* console logs
* source maps
* localhost
* staging URLs
* development flags
* unnecessary libraries
* unexpected files

Search generated JavaScript and configuration files.

Never print secrets.

---

# 12. BUNDLE ANALYSIS

Inspect:

* JavaScript bundle size
* CSS size
* dependencies
* duplicate libraries
* unnecessary code
* AI-related code size

Determine whether the widget is reasonably lightweight for an embeddable product.

If a large dependency is unnecessary, remove it only if safe.

Do not optimize blindly.

---

# 13. CACHE STRATEGY

Determine caching behavior for:

* widget JS
* CSS
* images
* fonts
* API responses
* AI responses if applicable

Verify:

* new releases propagate correctly
* stale JavaScript does not break the widget
* versioned assets behave correctly
* cache headers are appropriate

If using immutable/versioned assets, verify the strategy.

---

# 14. FAILURE / ROLLBACK PLAN

Determine:

* how deployment is rolled back
* how a bad widget release is disabled
* how a broken AI provider is handled
* how an API outage is handled
* how an asset regression is recovered

Document a practical rollback procedure.

Do not claim rollback exists if it does not.

---

# 15. PRODUCTION SMOKE TEST

After deployment or against the production artifact, test:

### Widget

* loads
* opens
* closes
* settings work
* accessibility features work
* AI works
* errors work
* retry works

### Keyboard

* TAB
* SHIFT+TAB
* ENTER
* SPACE
* ESC

### Mobile

* responsive layout
* touch controls
* viewport
* virtual keyboard

### AI

* normal request
* empty request
* malformed request
* timeout
* provider failure

### Network

* normal
* slow
* offline
* API unavailable

---

# 16. REAL-WORLD HOST PAGE TEST

Create a minimal production-like test page:

```html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Accessibility Widget Test</title>
</head>
<body>
  <main>
    <h1>Test Website</h1>
    <p>This page is used to verify the production widget.</p>
  </main>

  <!-- Production widget -->
</body>
</html>
```

Verify the widget does not:

* break the page
* alter layout unexpectedly
* alter metadata
* modify headings
* inject unwanted content
* interfere with navigation
* create console errors

---

# 17. HOSTILE CSS TEST

Test against:

```css
* {
  box-sizing: border-box;
}

* {
  font-family: Comic Sans MS, sans-serif !important;
}

button {
  all: unset;
}

div {
  line-height: 1;
}

body {
  overflow-x: hidden;
}

* {
  max-width: 100%;
}
```

Also test:

* high z-index host elements
* CSS reset
* dark mode
* custom fonts
* RTL
* extreme font sizes

The widget must remain functional.

---

# 18. ACCESSIBILITY RELEASE GATE

Before release confirm:

* keyboard navigation
* screen reader behavior
* focus management
* accessible names
* live regions
* contrast
* zoom
* reduced motion
* touch targets
* error announcements

No known critical accessibility defect may remain.

---

# 19. SECURITY RELEASE GATE

Confirm:

* no secrets in repository
* no secrets in bundle
* no dangerous HTML rendering
* no XSS
* CORS is intentional
* CSP is appropriate
* dependencies audited
* API protected
* rate limiting considered
* sensitive data not logged

Any P0 security issue blocks release.

---

# 20. AI RELEASE GATE

Confirm:

* API credentials secure
* input limits
* output validation
* XSS protection
* prompt injection considered
* timeout
* retry
* rate limiting
* cost controls
* failure handling
* privacy behavior

The widget must continue functioning safely if AI is unavailable.

---

# 21. SEO RELEASE GATE

Verify production:

* robots.txt
* sitemap
* canonical
* title
* description
* H1
* structured data
* Open Graph
* X metadata
* internal links
* 404
* HTTPS

Ensure no:

* `noindex`
* localhost URLs
* staging URLs
* broken canonical
* broken sitemap

unless intentionally configured.

---

# 22. AI SEARCH RELEASE GATE

Verify:

* product identity is explicit
* official website is clear
* official GitHub is clear
* documentation is accessible
* product description is factual
* technical explanations exist
* integration instructions exist
* AI behavior is documented
* limitations are documented

Do not make unsupported AI-search claims.

---

# 23. OPEN-SOURCE RELEASE GATE

Verify:

* README
* LICENSE
* SECURITY.md
* CONTRIBUTING.md
* CODE_OF_CONDUCT.md
* CHANGELOG
* GitHub metadata
* issue templates
* PR template

Ensure installation instructions work from a clean environment.

---

# 24. DOCUMENTATION TEST

Pretend you are a developer who has never seen the project.

Follow the README from beginning to end.

Determine:

* Can I install it?
* Can I configure it?
* Can I run it?
* Can I integrate it?
* Can I customize it?
* Can I understand the AI behavior?
* Can I troubleshoot it?
* Can I report a security issue?

Fix inaccurate documentation.

---

# 25. CHANGELOG / RELEASE NOTES

Create or update release notes based ONLY on actual changes.

Include:

* new features
* improvements
* bug fixes
* security fixes if appropriate
* breaking changes if any
* migration instructions if needed

Do not exaggerate.

---

# 26. GITHUB RELEASE PREPARATION

Verify:

* correct branch
* correct version
* clean working tree
* final commit
* tag strategy
* release notes
* package version
* documentation version

Do not create a release or tag unless the user/project workflow authorizes it.

If the environment permits release preparation but not publishing, prepare everything and clearly state what remains.

---

# 27. CI/CD RELEASE CHECK

Verify CI performs appropriate:

* installation
* lint
* typecheck
* tests
* build

If security/dependency checks are already configured, verify them.

Do not create unnecessarily complex CI.

---

# 28. MONITORING

Determine whether production has:

* error monitoring
* uptime monitoring
* API monitoring
* health checks
* deployment alerts

If absent, document the operational risk.

Do not pretend monitoring exists.

---

# 29. POST-DEPLOYMENT VERIFICATION

After deployment, verify:

* production URL
* HTTPS
* DNS
* widget loading
* AI endpoint
* API
* assets
* console
* network
* mobile
* keyboard
* accessibility
* SEO metadata

Perform a real smoke test against the deployed environment.

---

# 30. SEARCH ENGINE VERIFICATION

Where access/tools are available, verify:

* robots.txt accessible
* sitemap accessible
* canonical URLs
* rendered page
* structured data
* indexability

Do not claim Google/Bing has indexed the site unless verified.

Do not claim ranking.

---

# 31. RELEASE QUALITY MATRIX

Create this internal matrix:

| Area                  | Status | Blocking? |
| --------------------- | ------ | --------- |
| Build                 |        |           |
| Functionality         |        |           |
| Accessibility         |        |           |
| AI Safety             |        |           |
| Security              |        |           |
| Privacy               |        |           |
| Performance           |        |           |
| Browser Compatibility |        |           |
| Host Isolation        |        |           |
| SEO                   |        |           |
| AI Discoverability    |        |           |
| Documentation         |        |           |
| Open Source           |        |           |
| Deployment            |        |           |
| Monitoring            |        |           |

Every failed area must have an explanation.

---

# 32. RELEASE BLOCKERS

The following MUST block release:

* exposed production credentials
* critical security vulnerability
* production build failure
* major application crash
* critical accessibility failure
* broken AI functionality when AI is core functionality
* severe data leakage
* broken production deployment
* corrupted package
* missing required production environment configuration

---

# 33. FINAL RELEASE DECISION

Choose exactly ONE:

### RELEASE APPROVED

Everything critical passes.

### RELEASE APPROVED WITH NON-BLOCKING ISSUES

The product is safe to release but has documented minor issues.

### RELEASE BLOCKED

A production blocker remains.

Do not choose based on optimism.

Choose based on evidence.

---

# 34. FINAL REPORT

Return exactly:

## RELEASE STATUS

**Status:**

**Version:**

**Release Candidate:**

**Production URL:**

**Repository:**

---

## BUILD

* Installation:
* Build:
* Typecheck:
* Lint:
* Tests:
* Package:

---

## QA

* Functional:
* Accessibility:
* AI:
* Security:
* Performance:
* Browser:
* Mobile:
* Host isolation:

---

## SEO

* Technical SEO:
* On-page:
* Structured data:
* Sitemap:
* Robots:
* AI search readiness:

---

## OPEN SOURCE

* README:
* LICENSE:
* SECURITY:
* CONTRIBUTING:
* CODE OF CONDUCT:
* CHANGELOG:
* CI/CD:

---

## DEPLOYMENT

* Production configuration:
* HTTPS:
* DNS:
* CDN:
* Environment:
* Monitoring:
* Rollback:

---

## CHANGES MADE

List meaningful release-related changes.

---

## REMAINING ISSUES

List only genuine unresolved issues.

For each:

* Priority:
* Impact:
* Why unresolved:
* Recommended action:

---

## VALIDATION EVIDENCE

List actual commands, tests, browser checks, deployment checks, and validation tools used.

Never claim tests that were not executed.

---

# FINAL INSTRUCTION

Do not simply tell me what should be checked.

Actually inspect the repository.

Actually run the checks.

Actually fix safe issues.

Actually rebuild.

Actually test the release candidate.

Actually verify the production artifact.

Actually perform the final smoke test.

Do not introduce new features.

Do not make unnecessary architectural changes.

Do not fabricate results.

Do not stop after finding the first problem.

Continue until you can provide an evidence-based release decision.

The final question you must answer is:

> **"If this exact artifact were publicly released today, is there any known critical reason it should NOT be released?"**

If YES → **RELEASE BLOCKED**

If NO → continue evaluating all non-critical issues and provide the final release status.
