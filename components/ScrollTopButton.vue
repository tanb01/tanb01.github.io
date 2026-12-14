<template>
  <transition name="cv-pop">
    <button
      v-if="visible"
      type="button"
      class="scroll-top"
      :aria-label="$t('aria.scrollTop')"
      @click="scrollToTop"
    >
      <span aria-hidden="true">↑</span>
    </button>
  </transition>
</template>

<script>
import { onScrollFrame } from '@/utils/dom';

const SHOW_AFTER = 500;

export default {
  name: 'ScrollTopButton',
  data() {
    return { visible: false };
  },
  mounted() {
    this.stopScroll = onScrollFrame(() => {
      this.visible = window.pageYOffset > SHOW_AFTER;
    });
  },
  beforeDestroy() {
    if (this.stopScroll) this.stopScroll();
  },
  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};
</script>

<style lang="scss">
.cv-app .scroll-top {
  position: fixed;
  z-index: 25;
  right: max(24px, env(safe-area-inset-right, 0px));
  bottom: max(24px, env(safe-area-inset-bottom, 0px));
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border: 1px solid var(--accent);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 6px 20px rgba(0, 0, 0, .35);
  color: var(--bg);
  cursor: pointer;
  font: 600 24px/1 var(--f-body);
  transition: background .2s, transform .2s;
}

.cv-app .scroll-top:hover {
  background: var(--cloud);
  transform: translateY(-2px);
}

.cv-pop-enter-active,
.cv-pop-leave-active {
  transition: opacity .3s ease, transform .3s cubic-bezier(.2, .7, .2, 1);
}

.cv-pop-enter,
.cv-pop-leave-to {
  opacity: 0;
  transform: translateY(14px);
}
</style>
