<template>
  <section v-show="isDataForDeploy" class="run">
    <create-file-sites v-if="isCreateFileSites" class="log"
      :fSites="fSites"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="$emit('closeRun')"
      @closeSites="closeSites"
    />
    <copy-process v-if="isCopyProcess || isMoveProcess" class="log"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="$emit('closeRun')"
      @getDeployData="$emit('getDeployData')"
      @closeCopyProccess="$emit('closeRunModal')"
    />
    <deploy-process v-if="isDeployProcess" class="log"
      :readyCopyData="readyCopyData"
      @closeMoveProccess="this.$emit('closeRun')"
      :nameProcess="nameProcess"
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
    isMoveProcess: Boolean,
    nameProcess: String,
  },
  data() {
    return {
      isCopyProcess: false,
      isDataForDeploy: true,
    }
  },
  methods: {
    closeSites() {
    this.$emit('createFileSites'); 
    this.isCopyProcess = true;
    },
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
}

.wait {
  padding-left: 20px;
  padding-right: 20px;
  margin-top: 30px;
}

</style>