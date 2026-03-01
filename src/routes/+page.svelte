<script>
  import { base } from '$app/paths';
  import { lbToKg, kgToLb } from '$lib/converter';
  import { fade } from 'svelte/transition';

  let pounds = '';
  let kilograms = '';

  function handlePoundsInput() { kilograms = lbToKg(pounds); }
  function handleKilogramsInput() { pounds = kgToLb(kilograms); }
  function reset() { pounds = ''; kilograms = ''; }
</script>

<svelte:head>
  <title>Pounds to Kilograms Converter – Instant, Private, Client-Side</title>
  <meta name="description" content="Free real-time two-way converter between pounds (lb) and kilograms (kg). Fully client-side, no tracking, accurate conversion using 1 lb = 0.45359237 kg, rounded to 4 decimals. Works offline." />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Thorleif" />

  <!-- Open Graph / Facebook -->
  <meta property="og:title" content="Pounds to Kilograms Converter – Instant & Private" />
  <meta property="og:description" content="Simple, browser-only tool for accurate lb ↔ kg conversions. Real-time updates, zero data collection, responsive design. Perfect for fitness, travel, recipes." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- add a real 1200×630 image if you have one -->

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pounds to Kilograms Converter – Instant & Private" />
  <meta name="twitter:description" content="Client-side lb to kg converter. Instant, accurate, private – no servers involved." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />
</svelte:head>

<main class="container py-5 mt-4">
  <div class="row justify-content-center">
    <div class="col-12 col-md-8 col-lg-5">
      <div class="card p-4 p-md-5">
        <h1 class="text-center mb-4 fw-bold" style="color: var(--brand-color)">Converter</h1>
        
        <div class="mb-4">
          <label for="pounds" class="form-label small fw-bold text-muted">POUNDS (LB)</label>
          <input
            id="pounds"
            type="number"
            class="form-control form-control-lg text-center fs-3"
            bind:value={pounds}
            on:input={handlePoundsInput}
            placeholder="0.00"
          />
        </div>

        <div class="text-center my-3 text-muted">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
        </div>

        <div class="mb-4">
          <label for="kilograms" class="form-label small fw-bold text-muted">KILOGRAMS (KG)</label>
          <input
            id="kilograms"
            type="number"
            class="form-control form-control-lg text-center fs-3"
            bind:value={kilograms}
            on:input={handleKilogramsInput}
            placeholder="0.00"
          />
        </div>

        <button class="btn btn-brand w-100 mb-3" on:click={reset}>Reset Fields</button>
        <p class="text-center xsmall text-muted mb-0" style="font-size: 0.75rem;">1 lb = 0.45359237 kg</p>
      </div>
    </div>
  </div>
</main>

<section id="about" class="container py-5 my-5">
  <h2 class="fw-bold mb-4" style="color: var(--brand-color)">About This Converter</h2>
  <p class="lead text-muted mb-4">
    This Pounds to Kilograms Converter is a lightweight, privacy-first web utility built to deliver instant, accurate two-way conversions between pounds (lb) and kilograms (kg) — entirely in your browser.
  </p>
  <p>
    Created as a minimal, single-purpose tool, it solves a common everyday need: switching between imperial and metric weight units without delays, ads, tracking, or unnecessary features. Whether you're monitoring body weight for fitness, verifying luggage limits before a flight, adjusting recipes from American cookbooks to metric scales, comparing product specifications, or helping a friend understand a foreign scale reading, this converter provides reliable results the moment you type.
  </p>
  <p>
    The tool runs completely client-side using modern JavaScript and SvelteKit. No data is ever sent to servers, no inputs are logged, and no cookies or analytics scripts are present. Once the page loads, it works offline indefinitely — perfect for travel, low-connectivity areas, or anyone who values data privacy.
  </p>
  <p>
    Core technical choices ensure trustworthiness:
  </p>
  <ul class="list-unstyled ms-3">
    <li><strong>Exact conversion factor</strong>: 1 lb = 0.45359237 kg (international avoirdupois standard since 1959)</li>
    <li><strong>Precision</strong>: Internal math is exact; display rounds to 4 decimal places for clean, practical readability</li>
    <li><strong>Real-time two-way reactivity</strong>: Type in either field and the other updates instantly without loops or delays</li>
    <li><strong>Responsive design</strong>: Bootstrap-powered layout adapts seamlessly to phones, tablets, and desktops</li>
    <li><strong>Stateless & simple</strong>: No accounts, no storage, no settings — just open and use</li>
  </ul>
  <p>
    In contrast to bloated online converters that rely on remote APIs (often with tracking or rate limits), this tool keeps everything local for speed, reliability, and complete privacy. It loads quickly even on slow connections and stays consistent across browsers.
  </p>
  <p>
    The philosophy behind it is straightforward: focus deeply on one task and execute it exceptionally well. By avoiding feature creep, the result is a fast, trustworthy utility that respects your time and data. Bookmark it, share it, use it offline — it's yours to rely on whenever pounds and kilograms meet.
  </p>
  <!-- Optional: add word count note or small footer if desired -->
</section>

<section id="how-to-use" class="container py-5 my-5 bg-white rounded-5 shadow-sm p-5">
  <h2 class="fw-bold mb-4" style="color: var(--brand-color)">How to Use the Converter</h2>
  <p class="lead text-muted mb-4">
    Designed for zero learning curve — open the page and start typing. Here's the complete flow:
  </p>
  <div class="row g-4 text-center text-md-start">
    <div class="col-md-4">
      <h5 class="fw-semibold">1. Open & Choose a Field</h5>
      <p class="text-muted">
        Load the page in any modern browser (desktop or mobile). You'll see two large, clearly labeled input fields: "Pounds (lb)" and "Kilograms (kg)". Click or tap whichever unit you know.
      </p>
    </div>
    <div class="col-md-4">
      <h5 class="fw-semibold">2. Enter Your Value</h5>
      <p class="text-muted">
        Type a number — whole, decimal (use dot), or even negative if relevant. As you type each digit or change a value, the opposite field updates <strong>instantly</strong>. No "Convert" button needed. Backspace to correct; the linked field adjusts in real time.
      </p>
    </div>
    <div class="col-md-4">
      <h5 class="fw-semibold">3. Read & Reset</h5>
      <p class="text-muted">
        See the converted result appear immediately (rounded to 4 decimals). When done, click the prominent <strong>Reset</strong> button below — both fields clear in one action, ready for the next conversion.
      </p>
    </div>
  </div>
  <div class="mt-5">
    <h5 class="fw-semibold">Tips for Best Experience</h5>
    <ul class="list-unstyled ms-3">
      <li>On phones, fields stack vertically for comfortable tapping and reading.</li>
      <li>Empty one field → the other clears automatically (no stale numbers).</li>
      <li>Invalid input (letters/symbols) is ignored for conversion but stays visible so you can fix it.</li>
      <li>Works offline after first load — ideal for flights or remote areas.</li>
      <li>Large fonts and centered layout make values easy to read at a glance.</li>
      <li>Repeat conversions as often as needed — no limits, no wait.</li>
    </ul>
    <p class="mt-4 text-muted">
      The goal was maximum simplicity: if you can type a number, you already know how to use it. Real-time feedback removes friction, making quick comparisons (e.g., multiple luggage bags or weekly weight checks) effortless.
    </p>
  </div>
</section>

<section id="faq" class="container py-5 my-5">
  <h2 class="fw-bold mb-4" style="color: var(--brand-color)">Frequently Asked Questions</h2>
  <div class="accordion border-0" id="faqAccordion">
    <div class="card mb-3 p-3">
      <strong>Is this converter free to use?</strong>
      <p class="mb-0 text-muted">Yes — completely free, no ads, no sign-up, no premium tiers, forever.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>How accurate is the conversion?</strong>
      <p class="mb-0 text-muted">It uses the exact international standard: 1 lb = 0.45359237 kg. Results are mathematically precise and rounded to 4 decimal places for practical clarity.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Why does the other field update while I type?</strong>
      <p class="mb-0 text-muted">Real-time two-way reactivity is the core feature — see converted values instantly without pressing anything. Last-edited field controls direction to avoid loops.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>What happens if I delete everything in one field?</strong>
      <p class="mb-0 text-muted">The opposite field clears automatically. Keeps the display clean and prevents misleading leftover numbers.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Does it work offline?</strong>
      <p class="mb-0 text-muted">Yes — after the page loads once, all conversions run locally in your browser, even with no internet.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Is my data private and secure?</strong>
      <p class="mb-0 text-muted">100% private. No inputs leave your device, no tracking, no logs, no cookies for analytics — client-side only by design.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Why only pounds and kilograms?</strong>
      <p class="mb-0 text-muted">Single-purpose focus allows deeper optimization, simpler UI, and faster performance than multi-unit tools.</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Can I use negative or very small/large numbers?</strong>
      <p class="mb-0 text-muted">Yes — negatives convert correctly; very small/large values are handled within JavaScript precision limits (practical for most weights).</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>Is it suitable for medical or legal use?</strong>
      <p class="mb-0 text-muted">Mathematically accurate but not certified. Use certified scales for critical applications (health, trade).</p>
    </div>
    <div class="card mb-3 p-3">
      <strong>What browsers does it support?</strong>
      <p class="mb-0 text-muted">Any modern browser (Chrome, Firefox, Safari, Edge) on desktop or mobile. Responsive and accessible.</p>
    </div>
  </div>
  <p class="text-center mt-4 text-muted fst-italic">
    Still have a question? The tool is intentionally simple — most answers become obvious after one use.
  </p>
</section>

<style>
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type='number'] {
    -moz-appearance: textfield;
  }
</style>