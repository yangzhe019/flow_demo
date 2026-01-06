// 流程节点状态
export enum NodeStatus {
    COMPLETED = 'completed',
    IN_PROGRESS = 'in_progress',
    PENDING = 'pending',
    REJECTED = 'rejected'
}

// 流程节点类型
export interface FlowNode {
    id: string
    name: string
    nameEn: string
    icon: string
    status: NodeStatus
    order: number
    count?: number
}

// 采购申请详情
export interface PurchaseRequest {
    id: string
    requestNumber: string
    supplier: string
    createTime: string
    totalAmount: number
    status: NodeStatus
}

// 寻源事件详情
export interface SourcingEvent {
    id: string
    eventNumber: string
    eventName: string
    createTime: string
    participants: number
    status: NodeStatus
}

// 合同详情
export interface Contract {
    id: string
    contractNumber: string
    supplier: string
    signDate: string
    totalAmount: number
    status: NodeStatus
}

// 订单详情
export interface Order {
    id: string
    orderNumber: string
    supplier: string
    orderDate: string
    totalAmount: number
    status: NodeStatus
}

// 发货单详情
export interface DeliveryNote {
    id: string
    deliveryNumber: string
    deliveryDate: string
    carrier: string
    trackingNumber: string
    status: NodeStatus
}

// 收货单详情
export interface ReceiptNote {
    id: string
    receiptNumber: string
    receiptDate: string
    receiver: string
    quantity: number
    status: NodeStatus
}

// 退货单详情
export interface ReturnNote {
    id: string
    returnNumber: string
    returnDate: string
    reason: string
    quantity: number
    status: NodeStatus
}

// 结算详情
export interface Settlement {
    id: string
    settlementNumber: string
    settlementDate: string
    totalAmount: number
    status: NodeStatus
}

// 付款详情
export interface Payment {
    id: string
    paymentNumber: string
    paymentDate: string
    amount: number
    paymentMethod: string
    status: NodeStatus
}

// 统一的详情类型
export type DetailData =
    | PurchaseRequest
    | SourcingEvent
    | Contract
    | Order
    | DeliveryNote
    | ReceiptNote
    | ReturnNote
    | Settlement
    | Payment
