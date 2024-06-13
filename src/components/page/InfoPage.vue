<template>
  <main>
    <form 
      @submit.prevent  
      class="main-menu"
    >
      <input-block>Исходный сайт</input-block>
      <buttons-block @check="chekDomain" />
      <input-block>Целевой сайт</input-block>
    </form>
    <section class="response">
      <response-block 
        v-for="(value, key) in result"
        :key="key"
        :info="value" 
      />
    </section>
  </main>
</template>

<script>
import InputBlock from '@/components/InputBlock';
import ButtonsBlock from '@/components/ButtonsBlock';
import ResponseBlock from '@/components/ResponseBlock';
import { data, dataFull } from '@/components/data/data';
export default {
  components: {InputBlock, ButtonsBlock, ResponseBlock},
  data() {
    return {
      result: data,
    }
  },
  methods: {
    chekDomain(item) {
      Object.keys(item).map((infoBlock) => {
        Object.keys(item[infoBlock]).map((infoItem) => {
          this.result[infoBlock][infoItem] = item[infoBlock][infoItem];  
        })
      })
    },
    copySite(item) {
      console.log(item);
    },
  }
}
</script>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
  gap: 25px;
  margin-bottom: 100px;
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
  grid-template-rows: min-content min-content;
  width: 1200px;
  gap: 20px;
}
</style>