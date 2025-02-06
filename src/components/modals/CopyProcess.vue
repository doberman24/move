<template>
  <section class="copy-process">
    <h2 v-if="!isEndCopy">Процесс копирования...</h2>
    <h2 v-if="isEndCopy">Копирование завершено</h2>
    <section class="copy">
      <pre v-for="chunk in copyData">{{ chunk }}</pre>
      <div ref="copyscroll" class="scroll"></div>
    </section>
    <section class="button-control">
      <button-element class="wait" v-if="!isEndCopy && !errorData" disabled>Идет копирование . . .</button-element>
      <button-element class="retry" v-if="isEndCopy" @click="startCopy">&#8635;</button-element>
      <div class="button-close" v-if="errorData">
        <button-element class="wait" @click="$emit('closeMoveProccess')">Закрыть</button-element>
      </div>
      <div class="button-deploy" v-if="isEndCopy && !errorData">
        <button-element class="wait" @click="showQuestModal">Развернуть сайт</button-element>
      </div>  
    </section>
  </section>
</template>
    
<script>
import ButtonElement from '@/components/ui/ButtonElement';

export default {
  components: {ButtonElement},
  props: {
    readyCopyData: Object,
  },
  data() {
    return {
      errorData: false,
      copyData: [],
      isEndCopy: false,
    }
  },
  methods: {
    checkAnsiCar(str) {
      return str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
    },

    async startCopy() {
      this.copyData = [];
      this.isEndCopy = false;
      this.errorData = false;
      let resData = {};
      if (Object.keys(this.readyCopyData).length > 3) {
        resData = {
          domainOriginal: this.readyCopyData['domain-orig'],
          domainTarget: this.readyCopyData.site,
        };
      } else {
        resData = {
          domainOriginal: this.readyCopyData['domain-orig'],
          login: this.readyCopyData.login,
          domainTarget: this.readyCopyData['domain-targ'],
        };
      }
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
          const {value, done} = await reader.read();
          if (done) {
            this.isEndCopy = true;
            this.$refs.copyscroll?.scrollIntoView();
            break;
          }
          if (value.includes('Cannot find domain') || value.includes('not linked to site') || value.includes('has other linked domains')) {
            this.errorData = true;
          }
          this.copyData = [...this.copyData, this.checkAnsiCar(value)];
          this.$refs.copyscroll?.scrollIntoView();
        }
      } catch (error) {
        this.errorData = true;
        this.isEndCopy = true;
        this.copyData = [...this.copyData, error];
        console.log(error);
      }
    },

    showQuestModal() {
      this.$emit('getDeployData');
      this.$emit('closeCopyProccess');
    },
  },
  mounted() {
    this.startCopy();
  }
}
</script>
  
<style scoped>
h2 {
  text-transform: uppercase;
  width: 100%;
  text-align: center;
}

.copy {
  width: 800px;
  height: 500px;
  overflow: auto;
  color: #8c91bd;
}

.copy pre {
  margin: 0;
}

.wait {
  padding-left: 20px;
  padding-right: 20px;
  height: fit-content;
  justify-self: center;
}

.button-control {
  display: flex;
  height: 70px;
  align-items: end;
  justify-content: center;
}

.button-deploy,
.button-close {
  display: flex;
  width: 100%;
  justify-content: center;
  margin-right: 40px;
}

.retry {
  height: 38.5px;
  width: 42px;
  font-size: 1.8rem;
  padding: 0;
  line-height: 2rem;
  margin: 0;
}

</style>