<template>
  <aside class="flow-sidebar">
    <div class="sidebar-header">
      <h2 class="sidebar-title">业务流程</h2>
      <p class="sidebar-subtitle">Business Flow</p>
    </div>

    <div class="flow-timeline">
      <div
        v-for="(node, index) in nodes"
        :key="node.id"
        class="flow-node"
        :class="{
          active: activeNodeId === node.id,
          completed: node.status === 'completed',
          'in-progress': node.status === 'in_progress',
          pending: node.status === 'pending'
        }"
        @click="handleNodeClick(node)"
      >
        <!-- Timeline Line -->
        <div v-if="index < nodes.length - 1" class="timeline-line"></div>

        <!-- Node Content -->
        <div class="node-content">
          <div class="node-icon">
            <span class="icon-emoji">{{ node.icon }}</span>
            <div class="status-indicator"></div>
          </div>

          <div class="node-info">
            <div class="node-header">
              <h3 class="node-name">{{ node.name }}</h3>
              <span v-if="node.count !== undefined && node.count > 0" class="node-count">
                {{ node.count }}
              </span>
            </div>
            <p class="node-name-en">{{ node.nameEn }}</p>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import type { FlowNode } from '@/types'

defineProps<{
  nodes: FlowNode[]
  activeNodeId?: string
}>()

const emit = defineEmits<{
  nodeClick: [node: FlowNode]
}>()

const handleNodeClick = (node: FlowNode) => {
  emit('nodeClick', node)
}
</script>

<style scoped>
.flow-sidebar {
  width: 300px;
  background: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideInLeft 0.4s ease-out;
}

.sidebar-header {
  padding: var(--spacing-xl);
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(135deg, rgba(72, 202, 228, 0.05) 0%, transparent 100%);
}

.sidebar-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-xs) 0;
}

.sidebar-subtitle {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  font-weight: 500;
  letter-spacing: 0.5px;
  margin: 0;
  text-transform: uppercase;
}

.flow-timeline {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.flow-node {
  position: relative;
  cursor: pointer;
  transition: all var(--transition-base);
  animation: fadeIn 0.3s ease-out backwards;
}

.flow-node:nth-child(1) { animation-delay: 0.05s; }
.flow-node:nth-child(2) { animation-delay: 0.1s; }
.flow-node:nth-child(3) { animation-delay: 0.15s; }
.flow-node:nth-child(4) { animation-delay: 0.2s; }
.flow-node:nth-child(5) { animation-delay: 0.25s; }
.flow-node:nth-child(6) { animation-delay: 0.3s; }
.flow-node:nth-child(7) { animation-delay: 0.35s; }
.flow-node:nth-child(8) { animation-delay: 0.4s; }
.flow-node:nth-child(9) { animation-delay: 0.45s; }

.timeline-line {
  position: absolute;
  left: 24px;
  top: 60px;
  width: 2px;
  height: calc(100% - 10px);
  background: linear-gradient(
    to bottom,
    var(--color-border) 0%,
    transparent 100%
  );
  transition: all var(--transition-base);
}

.flow-node.completed .timeline-line {
  background: linear-gradient(
    to bottom,
    var(--color-primary) 0%,
    var(--color-border) 100%
  );
}

.node-content {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  background: var(--color-bg-tertiary);
  border: 1px solid transparent;
  transition: all var(--transition-base);
}

.flow-node:hover .node-content {
  background: var(--color-bg-hover);
  border-color: var(--color-primary);
  transform: translateX(4px);
}

.flow-node.active .node-content {
  background: rgba(72, 202, 228, 0.15);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-glow);
}

.node-icon {
  position: relative;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-primary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  flex-shrink: 0;
  transition: all var(--transition-base);
}

.flow-node.completed .node-icon {
  border-color: var(--color-success);
  background: rgba(6, 214, 160, 0.1);
}

.flow-node.in-progress .node-icon {
  border-color: var(--color-primary);
  background: rgba(72, 202, 228, 0.1);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(72, 202, 228, 0.4);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(72, 202, 228, 0);
  }
}

.flow-node.pending .node-icon {
  border-color: var(--color-border);
  opacity: 0.6;
}

.icon-emoji {
  font-size: var(--font-size-xl);
  filter: grayscale(0.3);
  transition: all var(--transition-base);
}

.flow-node:hover .icon-emoji,
.flow-node.active .icon-emoji {
  filter: grayscale(0);
  transform: scale(1.1);
}

.status-indicator {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  border: 2px solid var(--color-bg-tertiary);
  transition: all var(--transition-base);
}

.flow-node.completed .status-indicator {
  background: var(--color-success);
}

.flow-node.in-progress .status-indicator {
  background: var(--color-primary);
}

.flow-node.pending .status-indicator {
  background: var(--color-text-disabled);
}

.node-info {
  flex: 1;
  min-width: 0;
}

.node-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

.node-name {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  transition: color var(--transition-base);
}

.flow-node:hover .node-name,
.flow-node.active .node-name {
  color: var(--color-primary-light);
}

.node-count {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: white;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.node-name-en {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive */
@media (max-width: 1024px) {
  .flow-sidebar {
    width: 250px;
  }
}

@media (max-width: 768px) {
  .flow-sidebar {
    width: 100%;
    max-height: 300px;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }

  .flow-timeline {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .timeline-line {
    display: none;
  }
}
</style>
