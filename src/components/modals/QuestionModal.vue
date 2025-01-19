<template>
  <section class="question">
    <h2>Развернуть сайт на аккаунте<br><b>{{ readyCopyData.login }}</b></h2>
    <section class="main-menu">
      <div v-for="(values, key) of getDataForDeploy" :key="key" class="question-deploy">
        <div>
          <h4>Сайт: <b>{{ key }}</b></h4>
            <h4>{{ values.length > 1 ? 'Домены' : 'Домен' }}: <b v-for="value of values" :key="value">{{ value.fqdn }}</b></h4>
        </div>
      </div>
    </section>
      <div class="button-copy">
        <button-element class="retry" @click="$emit('retryGetData')">&#8635;</button-element>
        <div class="button-yes">
          <button-element class="butt" @click="$emit('closeQuestModal')">Да</button-element>
        </div>
        <div class="button-no">
          <button-element class="butt" @click="$emit('closeModal')">Нет</button-element>
        </div>
      </div>

  </section>
</template>
    
<script>
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {ButtonElement},
  props: {
    readyCopyData: Object,
    getDataForDeploy: Object
  },
}
</script>
  
<style scoped>

.question {
  padding: 50px;
  border-radius: 15px;
  background-color: #f3f3f3;
  max-width: 600px;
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
  max-height: 500px;
  overflow-y: auto;
}

.question-deploy {
  width: 100%;
  text-align: center;
  font-size: 1.3rem;
  padding-top: 10px;
  border-top: 1px solid #cacaca;;
}

.button-copy {
  display: flex;
  height: 70px;
  align-items: end;
  justify-content: center;
}

.button-yes,
.button-no {
  display: flex;
  width: 45%;
  justify-content: center;
}

.retry {
  height: 38.5px;
  width: 42px;
  font-size: 1.8rem;
  padding: 0;
  line-height: 2rem;
  margin: 0;
  margin-right: 20px;
}

.butt {
  padding-left: 20px;
  padding-right: 20px;
  height: fit-content;
  width: 100%;
  justify-self: center;
}

h4 {
  margin: 0;
  margin-bottom: 15px;
  color: #535886;
  font-weight: 500;
  overflow-x: auto;
  white-space: nowrap;
}
h4 b {
  padding-left: 20px;
  font-weight: 500;
  font-size: 1.3rem;
}

b {
  text-transform: lowercase;
  font-family: "Jura", sans-serif;
  color: #535886;
  font-size: 1.4rem;
}

b:not(b:last-child):after {
  content: ',';
}

</style>