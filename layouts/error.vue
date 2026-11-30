<template>
  <div class="error-page">
    <p class="error-code">{{ error.statusCode }}</p>
    <h1>{{ error.statusCode === 404 ? $t('error.notFound') : $t('error.other') }}</h1>
    <nuxt-link :to="localePath('/')">{{ $t('error.back') }}</nuxt-link>
  </div>
</template>

<script>
export default {
  name: 'ErrorLayout',
  props: {
    error: { type: Object, default: () => ({ statusCode: 500 }) }
  },
  head() {
    return {
      title: this.error.statusCode === 404 ? this.$t('error.notFound') : this.$t('error.other')
    };
  }
};
</script>

<style>
.error-page {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: #07090d;
  color: #eef2f7;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  text-align: center;
}

.error-page .error-code {
  color: #6cb6ff;
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 14px;
  letter-spacing: .14em;
}

.error-page h1 {
  font-size: clamp(28px, 5vw, 44px);
  font-weight: 600;
}

.error-page a {
  margin-top: 8px;
  color: #6cb6ff;
}
</style>
