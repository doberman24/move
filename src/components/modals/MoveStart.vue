<template>
  <section class="move-start">
    <h2>Проверка данных для переноса</h2>
    <form @submit.prevent class="info-move-modal">
      <fieldset class="input-info-move">
      <legend>Что</legend>
      <label class="label-domain-orig">
        Домен
        <input-element 
          class="domain-orig"
          :domain="data['domain-orig']"
          v-model="data['domain-orig']"
        />
      </label>
      <legend>Куда</legend>
      <label class="label-login-targ">
        Логин
        <input-element 
          class="login-targ"
          :domain="data['login-targ']"
          v-model="data['login-targ']"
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
        <!-- <label v-for="(value, key, count) in data" 
          :key="count"
          :class="`label-${key}`"
        >
          {{ key }}
          <input-element
            :class="key" 
            :domain="value"
            v-model="data[key]"
            :disabled="key === 'domain-orig'"
            />
        </label> -->
      </fieldset>
      <fieldset class="button-copy">
        <button-element
          @click="continueCopy"
        >
          Продолжить
        </button-element>
        <button-element
          @click="$emit('closeModal')"
        >
          Отмена
        </button-element>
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
  padding-top: 10px;
  padding-bottom: 10px;
}
.domain,
.domain-orig,
.site,
.login {
  max-width: 250px;
}
.cgii,
.php {
  max-width: 100px;
}

.label-login {
  border-top: 1px solid #cacaca;
  padding-top: 20px;
}
.label-cgii {
  padding-bottom: 20px;
}
.label-cms {
  display: none;
}

.button-copy {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin-top: 40px;
}

h2 {
  margin-top: 0;
  margin-bottom: 40px;
  text-transform: uppercase;
}
h2 b {
  text-transform: lowercase;
}
</style>