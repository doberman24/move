<template>
  <div class="modal">
    <section class="main-copy-modal">
      <h2>Развернуть сайт на аккаунте<br><b>{{ readyCopyData.login }}</b></h2>
      <section class="main-menu">
        <div class="question-deploy">
          <h4>Домен: <b>{{ readyCopyData.domain }}</b></h4>
          <h4>Сайт: <b>{{ readyCopyData.site ? require('punycode').toASCII(readyCopyData.site) : '' }}</b></h4>
        </div>
        <div class="button-copy">
          <button-element @click="showMoveModal">
            Да
          </button-element>
          <button-element @click="$emit('closeQuestModal')">
            Нет
          </button-element>
        </div>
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
    readyCopyData: Object,
  },
  data() {
    return {
      cms: '',
    }
  },
  methods: {
    async showMoveModal() {
      this.cms = this.readyCopyData.cms ? this.readyCopyData.cms : '',
      // let isDeploy = true;
      this.$emit('closeQuestModal');
      this.$emit('showMoveProccess');
      this.$emit('deployModal')
      let resData = {
        login: this.readyCopyData.login,
        domainOriginal: this.readyCopyData['domain-orig'],
        domainTarget: this.readyCopyData.domain,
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
            this.$emit('deployData', 'end-transmission');  
            break;
          }
          this.$emit('deployData', value);
        }      
      } catch (error) {
        this.$emit('deployData', 'TypeError: network error');
        console.log(error);
      }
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
  z-index: 2;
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
  align-items: center;
  color: #535886;
  padding: 50px;
  max-width: 900px;
}

h2 {
  margin: 0;
  margin-bottom: 20px;
  text-transform: uppercase;
  line-height: 40px;
  text-align: center;
  color: #535886;
  font-weight: 300;
}

.main-menu {
  width: 100%;
}

.question-deploy {
  width: 100%;
  text-align: center;
  font-size: 1.3rem;
}

.button-copy {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin-top: 40px;
}

h4 {
  margin: 0;
  margin-bottom: 15px;
  color: #535886;
  font-weight: 300;
}
h4 b {
  padding-left: 20px;
}

b {
  text-transform: lowercase;
  font-family: "Jura", sans-serif;
  color: #535886;
  font-weight: 600;
  font-size: 0.9em;
}

</style>