<template>
  <main>
    <form 
      @submit.prevent  
      class="main-menu"
    >
      <input-block>Исходный сайт</input-block>
      <buttons-block />
      <input-block>Целевой сайт</input-block>
    </form>
    <section class="response">
      <response-block />
      <response-block />
      <response-block />
      <response-block />
    </section>
  </main>
</template>

<script>
import InputBlock from '@/components/InputBlock';
import ButtonsBlock from '@/components/ButtonsBlock';
import ResponseBlock from '@/components/ResponseBlock';
export default {
  components: {InputBlock, ButtonsBlock, ResponseBlock}
}
</script>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
  gap: 25px;
}

.main-menu {
  font-family: "Comfortaa", sans-serif;
  width: 1200px;
  height: 200px;
  display: grid;
  grid-template-columns: 2fr 1fr 2fr;
  background-color: #f3f3f3;
  border-radius: 15px;
  align-items: center;
  color: #535886;
}

.response {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  width: 1200px;
  gap: 20px;
}
</style>