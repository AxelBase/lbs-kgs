<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Pounds to Kilograms Converter</title>
  <meta name="description" content="This client-side Pounds to Kilograms converter collects no personal data, stores nothing, and processes everything locally in your browser." />
  <meta property="og:title" content="Privacy Policy | Pounds to Kilograms Converter" />
  <meta property="og:description" content="This client-side Pounds to Kilograms converter collects no personal data, stores nothing, and processes everything locally in your browser." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: March 1, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Pounds to Kilograms Converter</strong>, a simple, fully client-side web utility. We are deeply committed to user privacy. This tool performs all conversions directly in your browser using JavaScript — <strong>no data is ever sent to us or any third party</strong>. Because nothing is collected, this Privacy Policy is short and straightforward: we collect <strong>zero personal information</strong> and maintain <strong>zero logs</strong>.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect, receive, or store:</p>
    <ul>
      <li>Any personal identifiable information (name, email, phone, address, etc.)</li>
      <li>Usage statistics (IP address, browser fingerprint, device type, operating system)</li>
      <li>The numbers or values you enter in the pounds or kilograms fields</li>
      <li>Any analytics, tracking events, or session data</li>
      <li>Cookies, localStorage data beyond temporary browser session needs, or any persistent identifiers</li>
    </ul>
    <p>All input values remain exclusively on your device for the duration of your visit. When you close or refresh the page, any temporary in-memory data is discarded automatically.</p>

    <h2>3. How the Converter Operates</h2>
    <p>The tool works entirely client-side:</p>
    <ul>
      <li>Real-time conversion uses fixed mathematical functions in JavaScript</li>
      <li>No API calls, no external requests, no telemetry</li>
      <li>Any browser caching of the static files (HTML, CSS, JS) is handled by your browser only</li>
      <li>Reset button clears in-memory values; no server interaction occurs</li>
    </ul>

    <h2>4. Third-Party Services and CDNs</h2>
    <p>We use Bootstrap and Bootstrap Icons via public CDNs for styling. These CDNs may log standard HTTP requests (IP, referrer) as part of normal internet infrastructure — this is outside our control and not specific to our tool. No tracking scripts, ads, or analytics are embedded.</p>

    <h2>5. Security of Your Data</h2>
    <p>Since we collect nothing, there is no data to secure on our end. We recommend using a modern, updated browser and avoiding public Wi-Fi when entering sensitive numbers (though no sensitive data is transmitted anyway).</p>

    <h2>6. Children’s Privacy</h2>
    <p>The converter is not directed at children under 13. We do not knowingly process data from children.</p>

    <h2>7. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy occasionally. Updates will appear here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>8. Contact</h2>
    <p>For questions about privacy, reach out via the contact form or email address listed on the site (if provided).</p>

    <p class="italic-note"><strong>Our core promise</strong>: zero collection, zero tracking, complete privacy — by design.</p>
  </article>
</div>

<style>
  /* Paste the full prose + layout style block from your blog posts here */
  .post-layout { max-width: 800px; padding-top: 2rem; padding-bottom: 4rem; }
  .breadcrumbs { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; font-size: 0.9rem; color: var(--text-secondary); }
  .breadcrumbs a { color: var(--accent-secondary); }
  .breadcrumbs a:hover { text-decoration: underline; }
  .breadcrumbs p { margin: 0; }
  .prose { line-height: 1.8; }
  .prose .post-meta { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; }
  .prose h1, .prose h2 { color: var(--accent-secondary); }
  .prose h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
  .prose h2 { margin-top: 2.5rem; border-bottom: 1px solid var(--secondary-bg); padding-bottom: 0.5rem; }
  .prose p { color: var(--text-primary); }
  .prose ul { list-style-type: '→ '; padding-left: 1.5rem; color: var(--text-primary); }
  .prose ul li::marker { color: var(--accent-primary); }
  .prose ul li { padding-left: 0.5rem; margin-bottom: 0.5rem; }
  .prose .italic-note { font-style: italic; color: var(--text-secondary); text-align: center; margin-top: 3rem; }
</style>