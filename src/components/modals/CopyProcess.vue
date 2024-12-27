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
      <button-element class="wait" v-if="isEndCopy" @click="startCopy">Повторить</button-element>
      <button-element class="wait" v-if="isEndCopy && !errorData" @click="showQuestModal">Развернуть сайт</button-element>
      <button-element class="wait" @click="$emit('closeMoveProccess')" v-if="errorData">Закрыть</button-element>
    </section>
  </section>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';

export default {
  components: {InputElement, ButtonElement},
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
          // this.isEndCopy = false;
          const {value, done} = await reader.read();
          if (done) {
            this.isEndCopy = true;
            break;
          }
          this.copyData = [...this.copyData, this.checkAnsiCar(value)];
          this.$refs.copyscroll?.scrollIntoView();
          if (value.includes('Cannot find domain') || value.includes('not linked to site')) {
            this.errorData = true
            this.isEndCopy = true;
          };
        }
        this.$refs.copyscroll?.scrollIntoView();
      } catch (error) {
        this.errorData = true;
        this.isEndCopy = true;
        this.copyData = [...this.copyData, error];
        console.log(error);
      }
    },

    showQuestModal() {
      this.$emit('closeCopyProccess');
      this.$emit('showQuestModal')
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
  margin-top: 30px;
}

</style>