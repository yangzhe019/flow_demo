<template>
  <div class="detail-panel">
    <!-- Purchase Request Details -->
    <section v-if="nodeId === 'purchase-request'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">采购申请详情</h2>
        <p class="section-subtitle">Purchase Request Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">📋</span>
            <span class="number">{{ (nodeData as PurchaseRequest).requestNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as PurchaseRequest).status)">
            <span class="badge-dot" :class="{ pulse: (nodeData as PurchaseRequest).status === 'in_progress' }"></span>
            {{ getStatusText((nodeData as PurchaseRequest).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">采购申请单</label>
              <p class="info-value">{{ (nodeData as PurchaseRequest).requestNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">公司主体</label>
              <p class="info-value">{{ (nodeData as PurchaseRequest).supplier }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">创建时间</label>
              <p class="info-value">{{ (nodeData as PurchaseRequest).createTime }}</p>
            </div>
          </div>

          <div class="amount-section">
            <label class="amount-label">金额</label>
            <p class="amount-value">¥{{ (nodeData as PurchaseRequest).totalAmount.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sourcing Event Details -->
    <section v-else-if="nodeId === 'review-event'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">寻源事件详情</h2>
        <p class="section-subtitle">Sourcing Event Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">🔍</span>
            <span class="number">{{ (nodeData as SourcingEvent).eventNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as SourcingEvent).status)">
            <span class="badge-dot pulse"></span>
            {{ getStatusText((nodeData as SourcingEvent).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">事件编号</label>
              <p class="info-value">{{ (nodeData as SourcingEvent).eventNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">事件名称</label>
              <p class="info-value">{{ (nodeData as SourcingEvent).eventName }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">创建时间</label>
              <p class="info-value">{{ (nodeData as SourcingEvent).createTime }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">参与方数量</label>
              <p class="info-value">{{ (nodeData as SourcingEvent).participants }} 家供应商</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contract Details -->
    <section v-else-if="nodeId === 'contract'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">合同详情</h2>
        <p class="section-subtitle">Contract Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">📄</span>
            <span class="number">{{ (nodeData as Contract).contractNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as Contract).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as Contract).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">合同编号</label>
              <p class="info-value">{{ (nodeData as Contract).contractNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">供应商</label>
              <p class="info-value">{{ (nodeData as Contract).supplier }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">签订日期</label>
              <p class="info-value">{{ (nodeData as Contract).signDate }}</p>
            </div>
          </div>

          <div class="amount-section">
            <label class="amount-label">合同金额</label>
            <p class="amount-value">¥{{ (nodeData as Contract).totalAmount.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Order Details -->
    <section v-else-if="nodeId === 'order'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">订单详情</h2>
        <p class="section-subtitle">Order Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">📦</span>
            <span class="number">{{ (nodeData as Order).orderNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as Order).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as Order).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">订单编号</label>
              <p class="info-value">{{ (nodeData as Order).orderNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">供应商</label>
              <p class="info-value">{{ (nodeData as Order).supplier }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">下单日期</label>
              <p class="info-value">{{ (nodeData as Order).orderDate }}</p>
            </div>
          </div>

          <div class="amount-section">
            <label class="amount-label">订单金额</label>
            <p class="amount-value">¥{{ (nodeData as Order).totalAmount.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Delivery Note Details -->
    <section v-else-if="nodeId === 'delivery-note'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">发货单详情</h2>
        <p class="section-subtitle">Delivery Note Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">🚚</span>
            <span class="number">{{ (nodeData as DeliveryNote).deliveryNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as DeliveryNote).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as DeliveryNote).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">发货单号</label>
              <p class="info-value">{{ (nodeData as DeliveryNote).deliveryNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">发货日期</label>
              <p class="info-value">{{ (nodeData as DeliveryNote).deliveryDate }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">承运商</label>
              <p class="info-value">{{ (nodeData as DeliveryNote).carrier }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">物流单号</label>
              <p class="info-value">{{ (nodeData as DeliveryNote).trackingNumber }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Receipt Note Details -->
    <section v-else-if="nodeId === 'receipt-note'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">收货单详情</h2>
        <p class="section-subtitle">Receipt Note Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">📥</span>
            <span class="number">{{ (nodeData as ReceiptNote).receiptNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as ReceiptNote).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as ReceiptNote).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">收货单号</label>
              <p class="info-value">{{ (nodeData as ReceiptNote).receiptNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">收货日期</label>
              <p class="info-value">{{ (nodeData as ReceiptNote).receiptDate }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">收货人</label>
              <p class="info-value">{{ (nodeData as ReceiptNote).receiver }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">收货数量</label>
              <p class="info-value">{{ (nodeData as ReceiptNote).quantity }} 件</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Return Note Details -->
    <section v-else-if="nodeId === 'return-note'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">退货单详情</h2>
        <p class="section-subtitle">Return Note Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">↩️</span>
            <span class="number">{{ (nodeData as ReturnNote).returnNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as ReturnNote).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as ReturnNote).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">退货单号</label>
              <p class="info-value">{{ (nodeData as ReturnNote).returnNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">退货日期</label>
              <p class="info-value">{{ (nodeData as ReturnNote).returnDate }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">退货原因</label>
              <p class="info-value">{{ (nodeData as ReturnNote).reason }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">退货数量</label>
              <p class="info-value">{{ (nodeData as ReturnNote).quantity }} 件</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Settlement Details -->
    <section v-else-if="nodeId === 'settlement'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">结算详情</h2>
        <p class="section-subtitle">Settlement Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">💰</span>
            <span class="number">{{ (nodeData as Settlement).settlementNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as Settlement).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as Settlement).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">结算单号</label>
              <p class="info-value">{{ (nodeData as Settlement).settlementNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">结算日期</label>
              <p class="info-value">{{ (nodeData as Settlement).settlementDate }}</p>
            </div>
          </div>

          <div class="amount-section">
            <label class="amount-label">结算金额</label>
            <p class="amount-value">¥{{ (nodeData as Settlement).totalAmount.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Payment Details -->
    <section v-else-if="nodeId === 'payment'" class="detail-section">
      <div class="section-header">
        <h2 class="section-title">付款详情</h2>
        <p class="section-subtitle">Payment Details</p>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <div class="request-number">
            <span class="icon">💳</span>
            <span class="number">{{ (nodeData as Payment).paymentNumber }}</span>
          </div>
          <span class="status-badge" :class="getStatusClass((nodeData as Payment).status)">
            <span class="badge-dot"></span>
            {{ getStatusText((nodeData as Payment).status) }}
          </span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <label class="info-label">付款单号</label>
              <p class="info-value">{{ (nodeData as Payment).paymentNumber }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">付款日期</label>
              <p class="info-value">{{ (nodeData as Payment).paymentDate }}</p>
            </div>
            <div class="info-item">
              <label class="info-label">付款方式</label>
              <p class="info-value">{{ (nodeData as Payment).paymentMethod }}</p>
            </div>
          </div>

          <div class="amount-section">
            <label class="amount-label">付款金额</label>
            <p class="amount-value">¥{{ (nodeData as Payment).amount.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Documents Section -->
    <section class="detail-section">
      <div class="section-header">
        <h2 class="section-title">相关文档</h2>
        <p class="section-subtitle">Related Documents</p>
      </div>

      <div class="documents-grid">
        <div class="document-card">
          <span class="doc-icon">📄</span>
          <span class="doc-name">{{ nodeName }}.pdf</span>
          <button class="doc-download">下载</button>
        </div>
        <div class="document-card">
          <span class="doc-icon">📊</span>
          <span class="doc-name">明细表.xlsx</span>
          <button class="doc-download">下载</button>
        </div>
        <div class="document-card">
          <span class="doc-icon">📝</span>
          <span class="doc-name">说明文档.docx</span>
          <button class="doc-download">下载</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { 
  PurchaseRequest, 
  SourcingEvent,
  Contract,
  Order,
  DeliveryNote,
  ReceiptNote,
  ReturnNote,
  Settlement,
  Payment,
  DetailData
} from '@/types'
import { NodeStatus } from '@/types'

const props = defineProps<{
  nodeId: string
  nodeName: string
  nodeData: DetailData
}>()

const getStatusClass = (status: NodeStatus) => {
  switch (status) {
    case NodeStatus.COMPLETED:
      return 'badge-success'
    case NodeStatus.IN_PROGRESS:
      return 'badge-info'
    case NodeStatus.PENDING:
      return 'badge-warning'
    case NodeStatus.REJECTED:
      return 'badge-danger'
    default:
      return 'badge-info'
  }
}

const getStatusText = (status: NodeStatus) => {
  switch (status) {
    case NodeStatus.COMPLETED:
      return '已完成'
    case NodeStatus.IN_PROGRESS:
      return '进行中'
    case NodeStatus.PENDING:
      return '待处理'
    case NodeStatus.REJECTED:
      return '已拒绝'
    default:
      return '未知'
  }
}
</script>

<style scoped>
.detail-panel {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.detail-section {
  animation: fadeIn 0.5s ease-out;
}

.section-header {
  margin-bottom: var(--spacing-lg);
}

.section-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-xs) 0;
}

.section-subtitle {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-card {
  background: var(--color-bg-card);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-base);
}

.detail-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-glow);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg);
  background: linear-gradient(135deg, rgba(72, 202, 228, 0.05) 0%, transparent 100%);
  border-bottom: 1px solid var(--color-border);
}

.request-number {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.request-number .icon {
  font-size: var(--font-size-2xl);
  filter: drop-shadow(0 0 8px rgba(72, 202, 228, 0.3));
}

.request-number .number {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-text-primary);
  font-family: 'Courier New', monospace;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--font-size-sm);
  font-weight: 600;
  border-radius: var(--radius-full);
  white-space: nowrap;
}

.badge-success {
  background: rgba(6, 214, 160, 0.15);
  color: var(--color-success);
  border: 1px solid rgba(6, 214, 160, 0.3);
}

.badge-info {
  background: rgba(76, 201, 240, 0.15);
  color: var(--color-info);
  border: 1px solid rgba(76, 201, 240, 0.3);
}

.badge-warning {
  background: rgba(255, 214, 10, 0.15);
  color: var(--color-warning);
  border: 1px solid rgba(255, 214, 10, 0.3);
}

.badge-danger {
  background: rgba(239, 71, 111, 0.15);
  color: var(--color-danger);
  border: 1px solid rgba(239, 71, 111, 0.3);
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: currentColor;
}

.badge-dot.pulse {
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

.card-body {
  padding: var(--spacing-lg);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.info-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  font-weight: 500;
}

.info-value {
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  font-weight: 600;
  margin: 0;
}

.amount-section {
  padding: var(--spacing-lg);
  background: linear-gradient(135deg, rgba(0, 180, 216, 0.1) 0%, rgba(0, 150, 199, 0.05) 100%);
  border: 1px solid rgba(72, 202, 228, 0.2);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.amount-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  font-weight: 500;
}

.amount-value {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-primary-light);
  margin: 0;
  font-family: 'Courier New', monospace;
  text-shadow: 0 0 20px rgba(72, 202, 228, 0.3);
}

/* Documents Section */
.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-md);
}

.document-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-bg-card);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  cursor: pointer;
}

.document-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.doc-icon {
  font-size: var(--font-size-2xl);
  flex-shrink: 0;
}

.doc-name {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.doc-download {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--color-primary);
  background: transparent;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  flex-shrink: 0;
}

.doc-download:hover {
  color: white;
  background: var(--color-primary);
}

/* Responsive */
@media (max-width: 768px) {
  .detail-panel {
    padding: var(--spacing-md);
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .documents-grid {
    grid-template-columns: 1fr;
  }

  .amount-value {
    font-size: var(--font-size-2xl);
  }
}
</style>
