<template>
  <section class="container">
    <!-- <Header ref="testRef" /> -->
    <Header />
    <!-- <button @click="retryGetData">click</button> -->
    <router-view />
  </section>
</template>

<script>
import Header from '@/components/ui/Header';
export default {
  components: {Header},
  // methods: {
  //   retryGetData() {
  //     this.$refs.testRef.testFunc();
  //     // console.log('click');
  //   }
  // }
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