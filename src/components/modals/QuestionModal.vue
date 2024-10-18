<template>
<div class="modal">
  <section class="main-copy-modal">
    <h2>Копирование завершено</h2>
    <form 
      @submit.prevent  
      class="main-menu"
    >
      <fieldset class="question-deploy">
        <label>Развернуть сайт?</label>
      </fieldset>
      <fieldset class="button-copy">
        <button-element>
          Да
        </button-element>
        <button-element>
          Нет
        </button-element>
      </fieldset>
    </form>
  </section>
</div>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {InputElement, ButtonElement},
  props: {
  },
}
</script>
  
<style scoped>



.modal {
  top: 0;
  display: none;
  position: fixed;
  height: 100vh;
  width: 100vw;
  background-color: rgba(49, 49, 49, 0.6);
  z-index: 1;
  justify-content: center;
  align-items: center;
}
.modal-active {
  display: flex;
}

.main-copy-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Comfortaa", sans-serif;
  background-color: #f3f3f3;
  border-radius: 15px;
  align-items: center;
  color: #535886;
  padding: 50px;
}

h2 {
  margin-top: 0;
  margin-bottom: 40px;
  text-transform: uppercase;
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

</style>