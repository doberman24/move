<template>
  <div class="modal" @click.self="$emit('closeMoveProccess')"
  >
    <section>
      <section class="main-copy-modal">
        <h2 v-if="!isCopy && !isDeploy">Содержимое файла <b>"sites"</b>:</h2>
        <h2 v-if="(isCopy && !endCopy) || (isDeploy && !endDeploy)">Процесс копирования...</h2>
        <h2 v-if="endCopy || (isDeploy && endDeploy)">Копирование завершено</h2>
        <section v-if="isDeploy" class="deploy">
          <pre v-for="chunk in checkDeploy()">{{ chunk }}</pre>
          <div ref="deployscroll" class="scroll"></div>
        </section>
        <section v-if="!isDeploy" class="copy-prepare">
          <section v-if="!isCopy" class="sites">
          <pre>{{ checkCustomer() }}</pre>
          </section>
          <section v-if="isCopy" class="copy">
            <pre v-for="chunk in copyData">{{ chunk }}</pre>
            <div ref="copyscroll" class="scroll"></div>
          </section>
        </section>
        <button-element class="wait" v-show="!isCopy && !errorData && !isDeploy" @click="startCopy">Начать копирование</button-element>
        <button-element 
          class="wait" 
          disabled v-if="(isCopy && !endCopy && !errorData) || (isDeploy && !endDeploy && !errorData)"
        >
          Идет копирование . . . 
        </button-element>
        <button-element class="wait" @click="showQuestModal" v-if="(endCopy && !errorData)">Развернуть сайт?</button-element>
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
      copyData: [],
      endCopy: false,
    }
  },
  methods: {
    async startCopy() {
      this.isCopy = true;
      let resData = {
        domainOriginal: this.readyCopyData['domain-orig'],
        domainTarget: this.readyCopyData.site,
      };
      let params = new URLSearchParams(resData).toString();
      try {
        const response = await fetch(`${process.env.VUE_APP_URL}/copy`, {
          method: 'post',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params
        });
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        while(true) {
          this.endCopy = false;
          const {value, done} = await reader.read();
          if (done) {
            this.endCopy = true;
            break;
          }
          this.copyData = [...this.copyData, this.checkAnsiCar(value)];
          this.$refs.copyscroll?.scrollIntoView();
          if (value.includes('Cannot find domain') || value.includes('not linked to site')) this.errorData = true;
        }
        this.$refs.copyscroll?.scrollIntoView();
      } catch (error) {
        this.copyData = error;
        console.log(error);
      }
    },
    
    checkAnsiCar(str) {
      return str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
    },
    checkCustomer() {
      this.errorData = false;
      if (this.fSites.includes('error:')) this.errorData = true;
      return this.checkAnsiCar(this.fSites);
    },
    showQuestModal() {
      this.$emit('closeMoveProccess');
      this.$emit('showQuestModal')
    },
    checkDeploy() {
      this.errorData = false;
      if (this.deployData.includes('Error:') || this.deployData.includes('TypeError: network error')) this.errorData = true;
      this.$refs.deployscroll?.scrollIntoView();
      const correctDeployData = this.deployData.map(item => this.checkAnsiCar(item));
      return correctDeployData;
    },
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
.copy,
.deploy {
  width: 800px;
  height: 500px;
  overflow: auto;
  color: #8c91bd;
}

.deploy pre,
.copy pre {
  margin: 0;
}
</style>