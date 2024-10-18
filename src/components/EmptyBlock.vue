<template>
<div class="empty-block">
  <div class="empty-title">
    <div class="empty-caption">
      <div class="empty-head">-Пусто-</div>
      <div class="empty-body">Домен не указан</div>
    </div>
    <div class="empty-req">Введите название домена в поле ввода</div>
  </div>
</div>
</template>
<script>
export default {
}
</script>

<style scoped>
.empty-block {
  border: 1px solid #cacaca;
  border-radius: 15px;
  height: 100%;
}
.empty-title {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-family: 'Wix Madefor Display', sans-serif;
  font-size: 7rem;
  color: #bbbdd3;
  height: 100%;
  text-align: center;
  background-color: #e3e5f5;
  border-radius: 15px;
}
.empty-caption {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.empty-head {
  text-transform: uppercase;
  font-weight: 700;
  
}
.empty-body {
  font-size: 4rem;
}
.empty-req {
  width: 70%;
  font-size: 2rem;
  text-align: center;
  margin-top: 50px;
}
</style>
