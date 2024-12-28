<template>
  <section class="run">
    <create-file-sites v-if="isCreateFileSites" class="log"
      :fSites="fSites"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
      @closeSites="closeSites"
    />
    <copy-process v-if="isCopyProcess" class="log"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
      @closeCopyProccess="this.$emit('closeRunModal')"
      @showQuestModal="this.$emit('showQuestModal')"
    />
    <deploy-process v-if="isDeployProcess" class="log"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
    />
  </section>
</template>
    
<script>
import CreateFileSites from '@/components/modals/CreateFileSites';
import CopyProcess from '@/components/modals/CopyProcess';
import DeployProcess from '@/components/modals/DeployProcess';

export default {
  components: {
    CreateFileSites,
    CopyProcess,
    DeployProcess
  },
  props: {
    fSites: String,
    readyCopyData: Object,
    isDeployProcess: Boolean,
    isCreateFileSites: Boolean,
  },
  data() {
    return {
      isCopyProcess: false,
    }
  },
  methods: {
    closeSites() {
    this.$emit('createFileSites'); 
    this.isCopyProcess = true;
    }
  },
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