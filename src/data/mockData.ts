import type {
    FlowNode,
    PurchaseRequest,
    SourcingEvent,
    Contract,
    Order,
    DeliveryNote,
    ReceiptNote,
    ReturnNote,
    Settlement,
    Payment
} from '@/types'
import { NodeStatus } from '@/types'

// 流程节点数据
export const flowNodes: FlowNode[] = [
    {
        id: 'purchase-request',
        name: '采购申请',
        nameEn: 'Purchase Request',
        icon: '📋',
        status: NodeStatus.COMPLETED,
        order: 1,
        count: 3
    },
    {
        id: 'review-event',
        name: '寻源事件',
        nameEn: 'Review Event',
        icon: '🔍',
        status: NodeStatus.IN_PROGRESS,
        order: 2,
        count: 0
    },
    {
        id: 'contract',
        name: '合同',
        nameEn: 'Contract',
        icon: '📄',
        status: NodeStatus.PENDING,
        order: 3,
        count: 1
    },
    {
        id: 'order',
        name: '订单',
        nameEn: 'Order',
        icon: '📦',
        status: NodeStatus.PENDING,
        order: 4,
        count: 1
    },
    {
        id: 'delivery-note',
        name: '发货单',
        nameEn: 'Delivery Note',
        icon: '🚚',
        status: NodeStatus.PENDING,
        order: 5,
        count: 2
    },
    {
        id: 'receipt-note',
        name: '收货单',
        nameEn: 'Receipt Note',
        icon: '📥',
        status: NodeStatus.PENDING,
        order: 6,
        count: 2
    },
    {
        id: 'return-note',
        name: '退货单',
        nameEn: 'Return Note',
        icon: '↩️',
        status: NodeStatus.PENDING,
        order: 7,
        count: 0
    },
    {
        id: 'settlement',
        name: '结算',
        nameEn: 'Settlement',
        icon: '💰',
        status: NodeStatus.PENDING,
        order: 8,
        count: 2
    },
    {
        id: 'payment',
        name: '付款',
        nameEn: 'Payment',
        icon: '💳',
        status: NodeStatus.PENDING,
        order: 9,
        count: 2
    }
]

// 各节点详细数据
export const nodeDetailsData = {
    'purchase-request': {
        id: '1',
        requestNumber: 'PR250887000122',
        supplier: '贝壳视原(重庆)信息技术有限公司',
        createTime: '2025-08-07 10:23:15',
        totalAmount: 5432.08,
        status: NodeStatus.COMPLETED
    } as PurchaseRequest,

    'review-event': {
        id: '1',
        eventNumber: 'SE250887000122',
        eventName: '办公用品采购寻源',
        createTime: '2025-08-08 14:30:00',
        participants: 5,
        status: NodeStatus.IN_PROGRESS
    } as SourcingEvent,

    'contract': {
        id: '1',
        contractNumber: 'CT250887000122',
        supplier: '贝壳视原(重庆)信息技术有限公司',
        signDate: '2025-08-10 09:00:00',
        totalAmount: 5432.08,
        status: NodeStatus.PENDING
    } as Contract,

    'order': {
        id: '1',
        orderNumber: 'PO250887000122',
        supplier: '贝壳视原(重庆)信息技术有限公司',
        orderDate: '2025-08-11 14:20:00',
        totalAmount: 5432.08,
        status: NodeStatus.PENDING
    } as Order,

    'delivery-note': {
        id: '1',
        deliveryNumber: 'DN250887000122',
        deliveryDate: '2025-08-15 08:30:00',
        carrier: '顺丰速运',
        trackingNumber: 'SF1234567890',
        status: NodeStatus.PENDING
    } as DeliveryNote,

    'receipt-note': {
        id: '1',
        receiptNumber: 'RN250887000122',
        receiptDate: '2025-08-17 10:15:00',
        receiver: '张三',
        quantity: 10,
        status: NodeStatus.PENDING
    } as ReceiptNote,

    'return-note': {
        id: '1',
        returnNumber: 'RTN250887000122',
        returnDate: '2025-08-18 11:00:00',
        reason: '质量问题',
        quantity: 2,
        status: NodeStatus.PENDING
    } as ReturnNote,

    'settlement': {
        id: '1',
        settlementNumber: 'ST250887000122',
        settlementDate: '2025-08-20 16:00:00',
        totalAmount: 5432.08,
        status: NodeStatus.PENDING
    } as Settlement,

    'payment': {
        id: '1',
        paymentNumber: 'PAY250887000122',
        paymentDate: '2025-08-22 14:30:00',
        amount: 5432.08,
        paymentMethod: '银行转账',
        status: NodeStatus.PENDING
    } as Payment
}

// 兼容旧代码
export const purchaseRequestData = nodeDetailsData['purchase-request']
export const sourcingEventData = nodeDetailsData['review-event']

// 搜索历史
export const searchHistory: string[] = [
    'PR250887000122',
    'PR250886000121',
    'PR250885000120'
]
