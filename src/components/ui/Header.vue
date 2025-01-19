<template>
  <header class="head">
    <nav class="nav">
      <div class="logo">
        <img src="@/img/logo.png" height="60px" alt="logo" />
      </div>
      <div class="ldap">
        <p>@support-console.beget</p>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  // methods: {
  //   testFunc() {
  //     console.log('test function');
  //   }
  // }
}
</script>

<style scoped>
  .head {
    display: flex;
    width: 100%;
    height: 70px;
    background-color: #535886;
    justify-content: center;
  }
  
  .nav {
    width: 1200px;
    display: flex;
    justify-content: space-between;
  }

  .ldap {
    font-family: "Comfortaa", sans-serif;
    align-self: center;
    font-size: 1.2rem;
    color: orange;
  }
</style>