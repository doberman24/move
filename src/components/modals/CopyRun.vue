<template>
  <section class="run">
    <create-file-sites v-if="isCreateFileSites" class="log"
      :fSites="fSites"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
      @fillingCopyData="fillingCopyData"
      @errorCopyData="errorCopyData"
      @closeSites="{isCreateFileSites = false; isCopyProcess = true}"
    />
    <copy-process v-if="isCopyProcess" class="log"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
      @closeCopyProccess="this.$emit('closeRunModal')"
      @showQuestModal="this.$emit('showQuestModal')"
    />
  </section>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';
import CreateFileSites from '@/components/modals/CreateFileSites.vue';
import CopyProcess from '@/components/modals/CopyProcess.vue';

export default {
  components: {
    InputElement, 
    ButtonElement,
    CreateFileSites,
    CopyProcess,
  },
  props: {
    fSites: String,
    readyCopyData: Object,
  },
  data() {
    return {
      isCreateFileSites: true,
      isCopyProcess: false,
    }
  },
  methods: {
    fillingCopyData(data) {
      this.copyData = [...this.copyData, data];
      console.log(this.copyData);
    },
    errorCopyData(error) {
      this.copyData = error;
    }
  }
}
</script>
  
<style scoped>

.run {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px;
  border-radius: 15px;
  background-color: #f3f3f3;
}

.log {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wait {
  padding-left: 20px;
  padding-right: 20px;
  margin-top: 30px;
}

h2 {
  text-transform: uppercase;
}

h2 b {
  text-transform: lowercase;
}

</style>