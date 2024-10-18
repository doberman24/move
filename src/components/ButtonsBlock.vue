<template>
  <fieldset>
    <ButtonElement :disabled="!domains[0]"
      @click="startChek"
    >
      Проверка
    </ButtonElement>
    <ButtonElement :disabled="!(domains[0] && domains[1])"
      @click="startCopy"
    >
      Копирование
    </ButtonElement>
    <ButtonElement :disabled="!(domains[0] && (domains[1] || logins[1]))"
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
    domains: Array,
    logins: Array,
  },

  methods: {
    startChek() {
      // kuprinn.com              kuprinn
      // tsxr-volg.ru             svv719ze
      // romashka-kirillovka.ru   krymgnn9
      // sitara.com               sitara
      // фмто.рф                  fmto19

      let isLoad = true;
      this.$emit('loading', isLoad);
      
      Promise.all(this.domains.map(item => {
        let resData = {
          domain: item,
        };
        let params = new URLSearchParams(resData).toString();
        // return fetch(`http://localhost:3000/api?domain=${item}`) 
        // return fetch(`http://te-suto.ru/api?domain=${item}`)
        // return fetch('http://localhost:3000/api', {
        return fetch('http://localhost:3000/api', {
        // return fetch('https://te-suto.ru/api', {
          method: 'post',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params
        })
      }))
      .then(responses => responses)
      .then(response => Promise.all(response.map(item => {
        if (item.status === 200) return item.json();
        else this.$emit('error', `Error ${item.status}`);
      })))
      .then(data =>  { 
        this.$emit('check', data);
        isLoad = false;
        this.$emit('loading', isLoad);
      })
      .catch(error => {
        this.$emit('error', error);
        isLoad = false;
        this.$emit('loading', isLoad);
      });


// ------- Отправка запроса без Promise.all ----------
      // this.$emit('check', {});
      // let numDomain = {};

      // this.domains.forEach((item, count) => {        
      // fetch(`http://localhost:3000/api?domain=${item}`)
      // .then(response => {
      //   if (response.status === 200) {
      //     response.json()
      //     .then(data => {
      //       numDomain[count] = data;
      //         this.$emit('check', numDomain, count);
      //         isLoad = false;
      //         this.$emit('loading', isLoad);
      //       });
      //     } else {
      //       isLoad = false;
      //       this.$emit('loading', isLoad);
      //       this.$emit('error', `Error ${response.status}`);
      //     }
      //   })
      //   .catch(error => {
      //     this.$emit('error', error);
      //     isLoad = false;
      //     this.$emit('loading', isLoad);
      //   });
      // });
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

/* button:disabled {
  opacity: 40%;
}
button:disabled:hover,
button:disabled:active {
  border-color: inherit;
  background-color: inherit;
  color: inherit;
  cursor: inherit;
} */
</style>