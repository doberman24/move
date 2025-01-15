<template>
  <section class="deploy-process">
    <h2 v-if="!isEndDeploy">Процесс копирования...</h2>
    <h2 v-if="isEndDeploy">Копирование завершено</h2>
    <section class="deploy">
      <pre v-html="deployData"></pre>
      <div ref="deployscroll" class="scroll"></div>
    </section>
    <section class="button-control">
      <button-element class="wait" v-if="!isEndDeploy && !errorData" disabled>Идет копирование . . .</button-element>
      <button-element class="retry" v-if="errorData" @click="startDeploy">&#8635;</button-element>
      <div class="button-close" v-if="errorData || isEndDeploy">
        <button-element class="wait" @click="$emit('closeMoveProccess')">Закрыть</button-element>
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
      deployData: '',
      isEndDeploy: false,
      cms: '',
    }
  },
  methods: {
    checkAnsiCar(str) {
      return str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
    },

    async startDeploy() {
      this.cms = this.readyCopyData.cms ? this.readyCopyData.cms : '';
      this.deployData = [];
      this.isEndDeploy = false;
      this.errorData = false;
      let resData = {
        login: this.readyCopyData.login,
        domainOriginal: this.readyCopyData['domain-orig'],
        domainTarget: this.readyCopyData['domain-targ'],
        isWordpress: this.cms.toLowerCase() === 'wordpress' ? 1 : '',
      };
      let params = new URLSearchParams(resData).toString();
      try {
        const response = await fetch(`${process.env.VUE_APP_URL}/deploy`, {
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
            this.isEndDeploy = true;
            this.$refs.deployscroll?.scrollIntoView();
            break;
          }
          // this.deployData = [...this.deployData, this.checkAnsiCar(value)];
          this.deployData += this.checkAnsiCar(value);
          this.$refs.deployscroll?.scrollIntoView();
          if (this.checkAnsiCar(value).includes('Error:')) {
            this.errorData = true;
          }
        }      
      } catch (error) {
        this.errorData = true;
        this.isEndDeploy = true;
        // this.deployData = [...this.deployData, error];
        this.deployData += error;
        console.log(error);
      }
    },    
  },
  mounted() {
    this.startDeploy();
  }
}
</script>
  
<style scoped>
h2 {
  text-transform: uppercase;
  width: 100%;
  text-align: center;
}

.deploy {
  width: 800px;
  height: 500px;
  overflow: auto;
  color: #8c91bd;
}

.deploy pre {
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

.button-close {
  display: flex;
  width: 100%;
  justify-content: center;
  margin-right: 40px;
}

.retry {
  height: fit-content;
  font-size: 1.8rem;
  padding: 0 4.75px 0 4.75px;
  line-height: 2rem;
  margin: 0;
}

</style>