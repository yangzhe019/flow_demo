<template>
  <div class="tracking-page">
    <AppHeader @search="handleSearch" />
    
    <div class="main-content">
      <FlowSidebar 
        :nodes="flowNodes" 
        :active-node-id="activeNodeId"
        @node-click="handleNodeClick"
      />
      
      <DetailPanel 
        :node-id="activeNodeId"
        :node-name="activeNodeName"
        :node-data="currentNodeData"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import FlowSidebar from '@/components/FlowSidebar.vue'
import DetailPanel from '@/components/DetailPanel.vue'
import { flowNodes, nodeDetailsData } from '@/data/mockData'
import type { FlowNode, DetailData } from '@/types'

const activeNodeId = ref('purchase-request')

// 计算当前节点名称
const activeNodeName = computed(() => {
  const node = flowNodes.find(n => n.id === activeNodeId.value)
  return node?.name || ''
})

// 计算当前节点数据
const currentNodeData = computed<DetailData>(() => {
  return nodeDetailsData[activeNodeId.value as keyof typeof nodeDetailsData]
})

const handleSearch = (query: string) => {
  console.log('Searching for:', query)
  // TODO: Implement search functionality
}

const handleNodeClick = (node: FlowNode) => {
  activeNodeId.value = node.id
  console.log('Node clicked:', node.name, '- Loading details...')
}
</script>

<style scoped>
.tracking-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0a1929 0%, #1a3a52 100%);
}

.main-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* Responsive */
@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
}
</style>
