<template>
  <nav class="nav" :aria-label="$t('aria.sections')">
    <span ref="progress" class="nav-progress" aria-hidden="true"></span>
    <div class="wrap nav-inner">
      <a class="mark" href="#top" :aria-label="$t('aria.home')"><i>BT</i>Benjamin Tan</a>
      <ul>
        <li v-for="id in sections" :key="id">
          <a :href="'#' + id" :class="{ active: activeSection === id }">{{ $t('nav.' + id) }}</a>
        </li>
      </ul>
      <LanguageDropdown />
    </div>
  </nav>
</template>

<script>
import LanguageDropdown from '@/components/LanguageDropdown';
import { SECTIONS } from '@/data/cv';
import { onScrollFrame, scrollProgress } from '@/utils/dom';

export default {
  name: 'SiteNav',
  components: { LanguageDropdown },
  data() {
    return { sections: SECTIONS, activeSection: '' };
  },
  mounted() {
    // The progress bar is written straight to the DOM so scrolling never triggers a Vue re-render.
    this.stopScroll = onScrollFrame(() => {
      this.$refs.progress.style.transform = 'scaleX(' + scrollProgress() + ')';
    });
    this.observeSections();
  },
  beforeDestroy() {
    if (this.stopScroll) this.stopScroll();
    if (this.observer) this.observer.disconnect();
  },
  methods: {
    observeSections() {
      if (typeof IntersectionObserver === 'undefined') return;
      this.observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) this.activeSection = entry.target.id;
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      this.sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) this.observer.observe(section);
      });
    }
  }
};
</script>

<style lang="scss">
.cv-page .nav {
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid var(--line);
  background: rgba(7, 9, 13, .82);
  backdrop-filter: saturate(1.4) blur(14px);
  -webkit-backdrop-filter: saturate(1.4) blur(14px);
}

.cv-page .nav-inner {
  display: flex;
  height: 60px;
  align-items: center;
  gap: 20px;
}

.cv-page .mark {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--fg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.cv-page .mark i {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  color: var(--accent);
  font-family: var(--f-mono);
  font-size: 11px;
  font-style: normal;
}

.cv-page .nav ul {
  display: flex;
  gap: 20px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;
}

.cv-page .nav ul a {
  color: var(--muted);
  font-size: 13px;
  text-decoration: none;
  transition: color .2s ease;
}

.cv-page .nav ul a:hover {
  color: var(--fg);
}

@media (max-width: 820px) {
  .cv-page .nav ul {
    display: none;
  }
}

.cv-page .nav {
  animation: cv-drop .6s cubic-bezier(.2, .7, .2, 1) backwards;
}

.cv-page .nav-progress {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--cloud));
  pointer-events: none;
  transform: scaleX(0);
  transform-origin: left center;
}

.cv-page .nav ul a {
  position: relative;
  padding: 4px 0;
}

.cv-page .nav ul a::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: var(--accent);
  content: "";
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform .3s cubic-bezier(.2, .7, .2, 1);
}

.cv-page .nav ul a:hover::after,
.cv-page .nav ul a.active::after {
  transform: scaleX(1);
}

.cv-page .nav ul a.active {
  color: var(--fg);
}

@media print {
  .cv-page .nav-progress {
    display: none;
  }
}
</style>
