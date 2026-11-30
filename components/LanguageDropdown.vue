<template>
  <div ref="root" class="lang-switch" @keydown.esc="close">
    <button
      type="button"
      class="lang-mark lang-toggle"
      aria-haspopup="listbox"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="$t('aria.language')"
      @click="open = !open"
    >
      {{ $i18n.locale.toUpperCase() }}<span class="lang-caret" aria-hidden="true">▾</span>
    </button>
    <transition name="cv-menu">
      <ul v-show="open" class="lang-menu" role="listbox" :aria-label="$t('aria.language')">
        <li v-for="item in locales" :key="item.code" role="none">
          <nuxt-link
            role="option"
            :aria-selected="item.code === $i18n.locale ? 'true' : 'false'"
            :class="{ active: item.code === $i18n.locale }"
            :to="switchLocalePath(item.code)"
            :hreflang="item.code"
            :lang="item.code"
            @click.native="close"
          >
            <b>{{ item.code.toUpperCase() }}</b>{{ item.name }}
          </nuxt-link>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script>
const LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' }
];

export default {
  name: 'LanguageDropdown',
  data() {
    return { open: false, locales: LOCALES };
  },
  mounted() {
    document.addEventListener('click', this.onDocumentClick);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.onDocumentClick);
  },
  methods: {
    close() {
      this.open = false;
    },
    onDocumentClick(event) {
      if (this.open && !this.$refs.root.contains(event.target)) this.close();
    }
  }
};
</script>

<style lang="scss">
.cv-page .lang-switch {
  position: relative;
  flex-shrink: 0;
}

.cv-page .lang-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  cursor: pointer;
}

.cv-page .lang-caret {
  font-size: 10px;
}

.cv-page .lang-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 150px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--surface-2);
  box-shadow: 0 12px 32px rgba(0, 0, 0, .45);
}

.cv-page .lang-menu a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 6px;
  color: var(--muted);
  font-size: 13px;
  text-decoration: none;
}

.cv-page .lang-menu a b {
  min-width: 22px;
  font-family: var(--f-mono);
  font-size: 11px;
  font-weight: 500;
}

.cv-page .lang-menu a:hover,
.cv-page .lang-menu a:focus-visible {
  background: var(--line);
  color: var(--fg);
}

.cv-page .lang-menu a.active {
  color: var(--accent);
}

.cv-page .lang-mark {
  flex-shrink: 0;
  padding: 3px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--f-mono);
  font-size: 11px;
  text-decoration: none;
}

.cv-page .lang-mark:hover {
  color: var(--fg);
}

@media (max-width: 820px) {
  .cv-page .lang-switch {
    margin-left: auto;
  }
}

.cv-page .lang-caret {
  display: inline-block;
  transition: transform .2s ease;
}

.cv-page .lang-toggle[aria-expanded='true'] .lang-caret {
  transform: rotate(180deg);
}

.cv-menu-enter-active,
.cv-menu-leave-active {
  transition: opacity .18s ease, transform .18s ease;
  transform-origin: top right;
}

.cv-menu-enter,
.cv-menu-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(.97);
}
</style>
