<template>
  <div v-reveal class="sec-head">
    <div class="eyebrow">{{ eyebrow }}</div>
    <h2>{{ title }}</h2>
    <p v-if="lead" class="lead">{{ lead }}</p>
  </div>
</template>

<script>
export default {
  name: 'SectionHead',
  props: {
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    lead: { type: String, default: '' }
  }
};
</script>
