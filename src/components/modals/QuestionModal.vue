<template>
  <section class="question">
    <h2>Развернуть сайт на аккаунте<br><b>{{ readyCopyData.login }}</b></h2>
    <section class="main-menu">
      <div class="question-deploy">
        <h4>Домен: <b>{{ readyCopyData.domain }}</b></h4>
        <h4>Сайт: <b>{{ readyCopyData.site ? require('punycode').toASCII(readyCopyData.site) : '' }}</b></h4>
      </div>
      <div class="button-copy">
        <button-element @click="this.$emit('closeQuestModal')">Да</button-element>
        <button-element @click="$emit('closeModal')">Нет</button-element>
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
}
</script>
  
<style scoped>

.question {
  padding: 50px;
  border-radius: 15px;
  background-color: #f3f3f3;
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