<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Pounds to Kilograms Converter</title>
  <meta name="description" content="Terms of use for this free, client-side Pounds to Kilograms conversion tool. No warranties, use at your own risk." />
  <meta property="og:title" content="Terms and Conditions | Pounds to Kilograms Converter" />
  <meta property="og:description" content="Terms of use for this free, client-side Pounds to Kilograms conversion tool. No warranties, use at your own risk." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: March 1, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Pounds to Kilograms Converter</strong> (the “Service”), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Service. These terms may be updated from time to time; continued use constitutes acceptance of changes.</p>

    <h2>2. Description of Service</h2>
    <p>The Service is a free, client-side web utility that converts values between pounds (lb) and kilograms (kg) in real time using JavaScript. All calculations occur in your browser. <strong>No account, registration, or payment is required</strong>. The Service is provided “as is” without any form of support or guaranteed uptime.</p>

    <h2>3. Permitted Use</h2>
    <p>You may use the Service for personal, non-commercial purposes, including:</p>
    <ul>
      <li>Converting weights for fitness, cooking, travel, or general reference</li>
      <li>Embedding or linking to the tool (with attribution if desired)</li>
    </ul>
    <p>You may <strong>not</strong> use the Service to:</p>
    <ul>
      <li>Scrape, copy, or redistribute the code or content for commercial gain</li>
      <li>Attempt to reverse-engineer or misuse the client-side logic</li>
      <li>Use the tool in any illegal, harmful, or fraudulent activity</li>
    </ul>

    <h2>4. No Warranties</h2>
    <p>The Service is provided <strong>as is</strong> and <strong>as available</strong>, without warranties of any kind, express or implied, including but not limited to accuracy, reliability, fitness for a particular purpose, or non-infringement. Conversion results are based on a fixed mathematical constant and rounded to four decimal places — they are <strong>not certified</strong> for legal, medical, commercial, or safety-critical use.</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from your use of (or inability to use) the Service, even if advised of the possibility of such damages. This includes errors in conversion results, loss of data, or any reliance on the output.</p>

    <h2>6. Accuracy Disclaimer</h2>
    <p>The conversion factor (1 lb = 0.45359237 kg) is the internationally accepted avoirdupois value. Results are mathematically correct within JavaScript number precision limits, but rounding and display choices may affect perceived accuracy. Always verify important conversions with certified tools when precision matters.</p>

    <h2>7. Intellectual Property</h2>
    <p>The design, code, and content of the Service are owned by the creator or licensed appropriately. You may not claim ownership or remove attribution notices (if present).</p>

    <h2>8. Termination</h2>
    <p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice or liability.</p>

    <h2>9. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the site is primarily operated, without regard to conflict of law principles.</p>

    <h2>10. Contact</h2>
    <p>Questions about these Terms should be directed to the contact information provided on the site.</p>

    <p class="italic-note"><strong>Use responsibly</strong> — this is a convenience tool, not a substitute for professional measurement devices.</p>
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