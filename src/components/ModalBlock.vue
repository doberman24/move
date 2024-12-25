<template>
  <div class="modal">
    <section class="main-copy-modal">
      <loading v-show="isLoad"/>
    </section>
  </div>
</template>

<script>
import Loading from '@/components/modals/Loading';
export default {
  components: {
    Loading,
  },
  props: {
    isLoad: Boolean,
  },
}
</script>

<style scoped>
.modal {
  top: 0;
  display: flex;
  position: fixed;
  height: 100vh;
  width: 100vw;
  background-color: rgba(49, 49, 49, 0.6);
  z-index: 1;
}

.main-copy-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Comfortaa", sans-serif;
  /* background-color: #f3f3f3; */
  border-radius: 15px;
  align-items: center;
  color: #535886;
  padding: 50px;
  width: 100%;
}
</style>
