<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar sticky-top bg-white shadow-sm">
  <nav class="container d-flex justify-content-between align-items-center py-3">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px;" class="me-2" />
        <span class="brand-text fw-bold fs-4">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button class="coffee-btn" on:click={toggleDropdown}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-md-inline">Buy me a coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="coffee-dropdown" transition:fly={{ y: 10, duration: 300 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span class="amt">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span class="amt">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
              <span class="amt">$10</span> Three Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" class="custom-amt" on:click={closeDropdown}>
              Own Amount
            </a>
            <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9" class="crypto-link" on:click={closeDropdown}>
              Bitcoin
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav-links d-none d-lg-flex m-0 list-unstyled gap-4">
      <li><a href="{base}/">Home</a></li>
      <li><a href="{base}/#about">About</a></li>
      <li><a href="{base}/#how-to-use">How to use</a></li>
      <li><a href="{base}/#faq">FAQ</a></li>
      <li><a href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<div class="main-wrapper flex-grow-1">
  <slot />
</div>

<footer class="footer mt-auto py-4 bg-white border-top">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
    <p class="m-0 text-muted small">
      © {currentYear} AxelBase Pounds to Kilograms Converter
    </p>
    <div class="footer-links d-flex gap-4 mt-2 mt-md-0">
      <a href="{base}/privacy">Privacy Policy</a>
      <a href="{base}/terms">Terms</a>
    </div>
  </div>
</footer>

<style>
  .brand-text { color: var(--brand-color); }

  .coffee-btn {
    background: var(--brand-color);
    color: white;
    border: none;
    padding: 8px 18px;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
  }
  .coffee-btn:hover {
    background: var(--brand-hover);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(63, 136, 143, 0.3);
  }

  .coffee-dropdown {
    position: absolute;
    top: 120%;
    left: 0;
    width: 220px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    border: 1px solid #eee;
    z-index: 1000;
    overflow: hidden;
  }
  .coffee-dropdown a {
    display: flex;
    justify-content: space-between;
    padding: 12px 16px;
    text-decoration: none;
    color: #444;
    font-size: 0.9rem;
    transition: background 0.2s;
  }
  .coffee-dropdown a:hover { background: var(--brand-light); color: var(--brand-color); }
  .amt { font-weight: 700; color: var(--brand-color); }
  .custom-amt { border-top: 1px solid #eee; font-weight: 600; }
  .crypto-link { background: #f9f9f9; font-size: 0.8rem !important; }

  .nav-links a {
    text-decoration: none;
    color: #555;
    font-weight: 500;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--brand-color); }

  .footer-links a {
    text-decoration: none;
    color: #888;
    font-size: 0.85rem;
    transition: color 0.3s;
  }
  .footer-links a:hover { color: var(--brand-color); }
</style>