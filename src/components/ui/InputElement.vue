<template>
  <input type="text">
</template>

<script>
export default {
    
}
</script>

<style scoped>
input {
  font-family: 'Jura', sans-serif;
  font-size: 1.2rem;
  font-weight: 500;
  width: 100%;
  padding: 3px 10px 5px 10px;
  outline: 1px solid #cacaca;
  border: none;
  border-radius: 10px;
  box-sizing: border-box;
  color: #535886;
}
input::placeholder {
  color: #a3a3a3;
  font-weight: 300;
}
input:focus {
  outline: 3px solid orange;
}
</style>