<template>
  <div 
    :class="{
      'modal-active': isLoad,
      'modal': !loadModalDomain,
      'modal-domain': loadModalDomain,
    }"
  >
    <div class="loader">
      <div class="inner one"></div>
      <div class="inner two"></div>
      <div class="inner three"></div>
    </div>
  </div>
</template>
  
<script>
export default {
  props: {
    isLoad: Boolean,
    loadModalDomain: Boolean,
  },
}
</script>
  
<style scoped>



.modal-domain {
  border-radius: 15px;
  display: none;
  position: absolute;
  height: 100%;
  width: 590px;
  background-color: rgba(49, 49, 49, 0.6);
  z-index: 1;
}

.modal {
  top: 0;
  display: none;
  position: fixed;
  height: 100vh;
  width: 100vw;
  background-color: rgba(49, 49, 49, 0.6);
  z-index: 1;
}
.modal-active {
  display: flex;
}

.loader, 
.loader-domain {
  position: absolute;
  top: calc(50% - 150px);
  left: calc(50% - 150px);
  justify-content: center;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  perspective: 800px;
}
.loader-domain {
  width: 150px;
  height: 150px;
  top: calc(50% - 75px);
  left: calc(50% - 75px);
}

.inner {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 50%;  
}

.inner.one {
  left: 0%;
  top: 0%;
  animation: rotate-one 1s linear infinite;
  border-bottom: 10px solid #e1bcff;
}

.inner.two {
  right: 0%;
  top: 0%;
  animation: rotate-two 1s linear infinite;
  border-right: 10px solid #e1bcff;
}

.inner.three {
  right: 0%;
  bottom: 0%;
  animation: rotate-three 1s linear infinite;
  border-top: 10px solid #e1bcff;
}

@keyframes rotate-one {
  0% {
    transform: rotateX(35deg) rotateY(-45deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(35deg) rotateY(-45deg) rotateZ(360deg);
  }
}

@keyframes rotate-two {
  0% {
    transform: rotateX(50deg) rotateY(10deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(50deg) rotateY(10deg) rotateZ(360deg);
  }
}

@keyframes rotate-three {
  0% {
    transform: rotateX(35deg) rotateY(55deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(35deg) rotateY(55deg) rotateZ(360deg);
  }
}
</style>