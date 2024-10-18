<template>
  <iframe src=""
    name="copy-iframe"
    frameBorder="0"
    class="copy-data"
    scrolling="auto"
    height="500px"
    width="800px" 
    @load="endTransmission"
  >
  </iframe>
</template>
    
<script>
export default {
  components: {},
  props: {
  },
  methods: {
    endTransmission() {
      alert('Оно загрузилось');
    }
  },
  // mounted() {
  //   alert('myframe is loaded');
  //     // form.submit();
  // }
}
</script>
  
<style scoped>



.modal {
  top: 0;
  display: flex;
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
  text-transform: uppercase;
}
</style>