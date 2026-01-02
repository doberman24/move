<template>
  <section class="container">
    <Header />
    <router-view />
  </section>
</template>

<script>
import Header from '@/components/ui/Header';
export default {
  components: {Header}
}
</script>

<style>
  body {
    margin: 0;
  }

  fieldset {
  border: none;
  padding: 0;
  margin: 0;
}
</style>