<template>
  <fieldset>
    <ButtonElement :disabled="!domainOriginal"
      @click="startChek"
    >
      Проверка
    </ButtonElement>
    <ButtonElement
      @click="startCopy"
    >
      Копирование
    </ButtonElement>
    <ButtonElement
      @click="startMove"
    >
      Перенос
    </ButtonElement>
  </fieldset>
</template>

<script>
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {ButtonElement},
  props: {
    domainOriginal: String,
    domainTarget: String,
  },
  methods: {
    startChek() {
      // kuprinn.com              kuprinn
      // tsxr-volg.ru             svv719ze
      // romashka-kirillovka.ru   krymgnn9
      // sitara.com               sitara
      // фмто.рф                  fmto19

      let isLoad = true;
      this.$emit('loading', isLoad);
      let resData = {
        domain_o: this.domainOriginal,
        domain_t: this.domainTarget
      };
      let params = new URLSearchParams(resData).toString();

      // fetch(`http://localhost:3000/api?domain_o=${this.domainOriginal}&domain_t=${this.domainTarget}`)
      // fetch(`http://te-suto.ru/api?domain_o=${this.domainOriginal}&domain_t=${this.domainTarget}`)
      
       fetch('http://localhost:3000/api', {
      // fetch('https://te-suto.ru/api', {
        method: 'post',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params
      })
      .then(response => {
        if (response.status === 200) {
          response.json()
          .then(data => {
            this.$emit('check', data);
            isLoad = false;
            this.$emit('loading', isLoad);
          });
        } else {
          isLoad = false;
          this.$emit('loading', isLoad);
          this.$emit('error', `Error ${response.status}`);
        }
      })
      .catch(error => {
        this.$emit('error', error);
        isLoad = false;
        this.$emit('loading', isLoad);

        // console.log(error);
      });
    },
    startCopy() {
      this.$emit('copy', 'Копирование');
    },
    startMove() {
      console.log('Перенос');
    },
  }
}
</script>

<style scoped>
fieldset {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

button:disabled {
  opacity: 40%;
}
button:disabled:hover,
button:disabled:active {
  border-color: inherit;
  background-color: inherit;
  color: inherit;
  cursor: inherit;
}
</style>