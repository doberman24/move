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
  methods: {
    startChek() {
      fetch('https://lixit.ru/api')
      .then(response => {
        response.json()
        .then(data => {
          this.$emit('check', data);
        });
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