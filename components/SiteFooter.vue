<template>
  <footer>
    <div class="wrap footer-inner">
      <span>© {{ year }} Benjamin Tan · Paris</span>
      <span>{{ $t('footer.note') }}</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'SiteFooter',
  computed: {
    year() {
      return new Date().getFullYear();
    }
  }
};
</script>

<style lang="scss">
.cv-page footer {
  border-top: 1px solid var(--line);
  color: var(--dim);
  font-size: 12.5px;
}

.cv-page .footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-top: 28px;
  padding-bottom: 28px;
}
</style>
