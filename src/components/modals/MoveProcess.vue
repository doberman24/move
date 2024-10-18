<template>
  <div class="modal" @click.self="$emit('closeMoveProccess')"
  >
    <section class="main-copy-modal">
      <h2>Процесс копирования...</h2>
      <!-- <move-frame /> -->
      <iframe :src="`data:text/html,<pre> ${checkCustomer()} </pre>`"
        name="copy-iframe"
        frameBorder="0"
        class="copy-data"
        scrolling="auto"
        height="500px"
        width="800px" 
        @load="endTransmission"
      >
      </iframe>
      <form @submit="moveFrame = true" action="http://localhost:3000/api/copy" method="post" target="copy-iframe">
        <input type="hidden" name="domain-original" :value="readyCopyData['domain-orig']">
        <input type="hidden" name="domain-target" :value="readyCopyData.domain">
        <button-element>Начать копирование</button-element>
      </form>
    </section>
  </div>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';

export default {
  components: {InputElement, ButtonElement},
  props: {
    fSites: String,
    readyCopyData: Object,
  },
  data() {
    return {
      moveFrame: false,
      count: 0,
    }
  },
  methods: {
    endTransmission() {
      this.count++;
      this.count < 2 || alert('myframe is loaded');
    },
    checkCustomer() {
      return this.fSites.includes('Cannot find customer') ? `Cannot find customer with login ${this.readyCopyData.login}(10001)` : this.fSites;
    }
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
  justify-content: center;
  align-items: center;
}
.modal-active {
  display: flex;
}

.main-copy-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Comfortaa", sans-serif;
  background-color: #f3f3f3;
  border-radius: 15px;
  align-items: center;
  color: #535886;
  padding: 50px;
}

h2 {
  text-transform: uppercase;
}
</style>