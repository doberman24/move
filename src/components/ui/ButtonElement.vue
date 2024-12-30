<template>
  <button
  >
    <slot></slot>
  </button>
</template>

<script>
export default {
  
}
</script>

<style scoped>
  button {
    font-family: 'Comfortaa', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    padding: 8px 10px 5px 10px;
    margin: 0 25px;
    border: 3px solid #535886;
    color: #535886;
    border-radius: 20px;
    cursor: pointer;
    text-transform: uppercase;
    transition: 0.2s;
  }
  button:hover {  
    border: 3px solid orange;
  }
  
  button:focus   {
    outline: none;
    /* border: 3px solid orange; */
  }

  button:active {
    color: #f3f3f3;
    background-color: orange;
  }

button:disabled {
  opacity: 40%;
}
button:disabled:hover,
button:disabled:active {
  border-color: inherit;
  background-color: inherit;
  color: inherit;
  cursor: inherit;
}
</style>