<template>
  <fieldset>
    <ButtonElement>Проверка</ButtonElement>
    <ButtonElement>Копирование</ButtonElement>
    <ButtonElement>Перенос</ButtonElement>
  </fieldset>
</template>

<script>
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {ButtonElement}
}
</script>

<style scoped>
fieldset {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
</style>