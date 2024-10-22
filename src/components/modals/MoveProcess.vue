<template>
  <div class="modal" @click.self="$emit('closeMoveProccess')"
  >
    <section>
      <section class="main-copy-modal">
        <h2 v-if="!isCopy && !isDeploy">Содержимое файла <b>"sites"</b>:</h2>
        <h2 v-if="(isCopy && count < 1) || (isDeploy && !endDeploy)">Процесс копирования...</h2>
        <h2 v-if="(count > 0) || (isDeploy && endDeploy)">Копирование завершено</h2>
        <section v-if="isDeploy" class="deploy">
          <pre v-for="chunk in checkDeploy()">{{ chunk }}</pre>
          <div ref="refscroll" class="scroll"></div>
        </section>
        <section v-if="!isDeploy" class="copy-prepare">
          <section v-if="!isCopy" class="sites">
          <pre>{{ checkCustomer() }}</pre>
          </section>
          <section class="copy-iframe" ref="myframe">
            <iframe v-if="isCopy" 
              src=""
              name="copy-iframe"
              frameBorder="0"
              class="copy-data"
              width="800px"
              height="500px"
              @load="endTransmission"
            >
            </iframe>
            <form @submit="moveFrame = true" action="http://localhost:3000/api/copy" method="post" target="copy-iframe">
              <input type="hidden" name="domain-original" :value="readyCopyData['domain-orig']">
              <input type="hidden" name="domain-target" :value="readyCopyData.site">
              <button-element class="wait" v-show="!isCopy && !errorData" @click="isCopy = true">Начать копирование</button-element>
            </form>
          </section>
        </section>
        <button-element 
          class="wait" 
          disabled v-if="(isCopy && count < 1 && !errorData) || (isDeploy && !endDeploy && !errorData)"
        >
          Идет копирование . . . 
        </button-element>
        <button-element class="wait" @click="showQuestModal" v-if="(count > 0 && !errorData)">Развернуть сайт?</button-element>
        <button-element class="wait" @click="$emit('closeMoveProccess')" v-if="(isDeploy && endDeploy) || errorData">Закрыть</button-element>
      </section>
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
    isDeploy: Boolean,
    deployData: Array,
    endDeploy: Boolean,
  },
  data() {
    return {
      moveFrame: false,
      count: 0,
      isCopy: false,
      errorData: false,
    }
  },
  methods: {
    endTransmission() {
      this.count++;
      this.$refs.myframe.contentWindow?.scrollIntoView({behavior: 'smooth'});
    },
    checkCustomer() {
      this.errorData = false;
      if (this.fSites.includes('error:')) this.errorData = true;
      return this.fSites;
    },
    showQuestModal() {
      this.$emit('closeMoveProccess');
      this.$emit('showQuestModal')
    },
    checkDeploy() {
      this.errorData = false;
      if (this.deployData.includes('Error:')) this.errorData = true;
      this.$refs.refscroll?.scrollIntoView();
      return this.deployData;
    },
  },
}
</script>
  
<style scoped>

/* <iframe :src="`data:text/html,<pre> ${checkCustomer()} </pre>`" */

  iframe {
    overflow: hidden;
  }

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

.main-copy-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Comfortaa", sans-serif;
  background-color: #f3f3f3;
  border-radius: 15px;
  color: #535886;
  padding: 50px;
}

.copy-iframe {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

h2 {
  text-transform: uppercase;
}


.wait {
  padding-left: 20px;
  padding-right: 20px;
  margin-top: 30px;
}

h2 b {
  text-transform: lowercase;
}

.sites,
.deploy {
  width: 800px;
  height: 500px;
  overflow: auto;
  color: #8c91bd;
}

.deploy pre {
  margin: 0;
}
</style>