<template>
  <section class="copy-prepare">
    <h2>Содержимое файла <b>"sites"</b>:</h2>
    <section class="sites">
      <pre>{{ checkCustomer() }}</pre>
    </section>
    <section class="button-control">
      <button-element class="wait" v-if="!errorData" @click="this.$emit('closeSites');">Начать копирование</button-element>
      <button-element class="wait" @click="$emit('closeMoveProccess')" v-if="errorData">Закрыть</button-element>
    </section>
  </section>
</template>
    
<script>
import ButtonElement from '@/components/ui/ButtonElement';

export default {
  components: {ButtonElement},
  props: {
    fSites: String,
    readyCopyData: Object,
  },
  data() {
    return {
      errorData: false,
    }
  },
  methods: {
    checkAnsiCar(str) {
      return str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
    },

    checkCustomer() {
      this.errorData = false;
      if (this.fSites.includes('error:') || this.fSites.includes('Cannot find customer')) this.errorData = true;
      return this.checkAnsiCar(this.fSites);
    },
  },
}
</script>
  
<style scoped>

.sites {
  width: 800px;
  height: 500px;
  overflow: auto;
  color: #8c91bd;
}

.wait {
  padding-left: 20px;
  padding-right: 20px;
  width: fit-content;
}

h2 {
  text-transform: uppercase;
  width: 100%;
  text-align: center;
}

h2 b {
  text-transform: lowercase;
}

.button-control {
  display: flex;
  height: 70px;
  align-items: end;
  justify-content: center;
}

</style>