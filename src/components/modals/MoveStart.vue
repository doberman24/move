<template>
  <section class="move-start">
    <h2>Проверка данных для переноса</h2>
    <form @submit.prevent class="info-move-modal">
      <fieldset class="input-info-move">
        <legend>Что:</legend>
        <label class="label-domain-orig">
          Домен
          <input-element 
            class="domain-orig"
            :domain="data['domain-orig']"
            v-model="data['domain-orig']"
          />
        </label>
        <legend>Куда:</legend>
        <label class="label-login">
          Логин
          <input-element 
            class="login-targ"
            :domain="data.login"
            v-model="data.login"
          />
        </label>

        <label class="label-domain-targ">
          Домен
          <input-element 
            class="domain-targ"
            :domain="data['domain-targ']"
            v-model="data['domain-targ']"
          />
        </label>
      </fieldset>
      <fieldset class="button-copy">
        <button-element @click="$emit('closeCopyStartModal', data)">Продолжить</button-element>
        <button-element @click="$emit('closeModal')">Отмена</button-element>
      </fieldset>
    </form>
  </section>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {InputElement, ButtonElement},
  props: {
    moveData: Object,
  },
  data() {
    return {
      data: this.moveData,
    }
  },
  methods: {
    continueCopy() {
      console.log(this.moveData);
    },
  },
}
</script>
  
<style scoped>
.move-start {
  padding: 50px;
  border-radius: 15px;
  background-color: #f3f3f3;
}

label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  font-size: 1.2rem;
  padding: 10px 0 5px 10px;
}

input {
  max-width: 350px;
}

legend {
  padding-top: 15px;
  margin-left: -10px;
  font-family: "Poiret One", sans-serif;
  font-size: 1.7rem;
  text-transform: lowercase;
}

.label-domain-orig {
  border-bottom: 1px solid #cacaca;
  padding-bottom: 20px;
}

.button-copy {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin-top: 40px;
}

h2 {
  margin-top: 0;
  margin-bottom: 0;
  text-transform: uppercase;
}
</style>