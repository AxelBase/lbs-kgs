<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { href: '/blog/posts/post1', title: 'Introducing the Pounds to Kilograms Converter', description: 'A simple, privacy-first, fully client-side tool for instant two-way conversion between pounds and kilograms — no data leaves your browser.' },
    { href: '/blog/posts/post2', title: 'Understanding the Conversion Factor and Precision', description: 'Why we use the exact international factor 1 lb = 0.45359237 kg, how reciprocal calculation works for kg → lb, and why we round to 4 decimal places for accuracy and readability.' },
    { href: '/blog/posts/post3', title: 'How Real-Time Two-Way Conversion Works', description: 'Explanation of the reactive mechanism: typing in either field instantly updates the other using precise multiplication/division, with safeguards against invalid input.' },
    { href: '/blog/posts/post4', title: 'Using the Converter Effectively on Any Device', description: 'Tips for mobile and desktop usage, handling large or small values, and why the large input fields and responsive layout improve everyday conversions.' },
    { href: '/blog/posts/post5', title: 'Dealing with Empty Inputs and Reset Behavior', description: 'How the tool handles blank fields gracefully (showing empty result), and why the single Reset button clears both inputs instantly for quick new calculations.' },
    { href: '/blog/posts/post6', title: 'Why Client-Side Only Matters for This Utility', description: 'Benefits of zero server communication: instant results, complete privacy, offline capability, and no rate limits or external dependencies.' },
    { href: '/blog/posts/post7', title: 'Common Conversion Scenarios and Practical Examples', description: 'Real-world examples: body weight tracking, recipe adjustments, luggage limits, and how the 4-decimal precision helps in both casual and precise contexts.' }
  ];
</script>

<svelte:head>
  <title>Blog | Pounds ↔ Kilograms Converter Insights</title>
  <meta name="description" content="Learn how this simple client-side converter works, understand the math behind accurate lb/kg conversions, and get the most out of real-time two-way unit switching." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: Pounds ↔ Kilograms Converter Insights</h1>
    <p class="subtitle">
      Practical guides, technical explanations, and usage tips for this lightweight, browser-only utility.
      Instant, precise, and completely private conversions between pounds (lb) and kilograms (kg).
      Check out the <a href="{base}/" target="_blank" rel="noopener noreferrer">main converter tool</a> to try it now.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }
  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 2rem;
  }
  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
  }
  .subtitle {
    font-size: 1.1rem;
    color: var(--text-secondary);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .post-title {
    font-size: 1.25rem;
    color: var(--accent-secondary);
    margin-bottom: 0.75rem;
  }
  .post-description {
    color: var(--text-secondary);
    flex-grow: 1;
    margin-bottom: 1rem;
  }
  .read-more {
    color: var(--accent-primary);
    font-weight: 600;
    align-self: flex-start;
    transition: var(--transition-fast);
  }
  .post-card:hover .read-more {
    transform: translateX(5px);
  }
</style>