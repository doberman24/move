<template>
  <fieldset>
    <ButtonElement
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
      // fetch(`http://localhost:3000/api?domain_o=${this.domainOriginal}&domain_t=${this.domainTarget}`)
      fetch(`http://te-suto.ru/api?domain_o=${this.domainOriginal}&domain_t=${this.domainTarget}`)
      .then(response => {
        response.json()
        .then(data => {
          // console.log(data);
          this.$emit('check', data);
        });
      })
      .catch(error => {
        this.$emit('error', error);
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
</style>