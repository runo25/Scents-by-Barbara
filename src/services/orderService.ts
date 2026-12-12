import type { OrderRecord } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

export const orderService = {
  async listOrders(): Promise<OrderRecord[]> {
    return readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
  },

  async getOrderByNumber(orderNumber: string): Promise<OrderRecord | undefined> {
    const list = readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
    return list.find((order) => order.orderNumber === orderNumber);
  },

  async createOrder(
    payload: Omit<OrderRecord, 'orderNumber' | 'createdAt' | 'estimatedDelivery'>
  ): Promise<OrderRecord> {
    const randomNum = Math.floor(1000 + Math.random() * 8999);
    const orderNumber = `SBB-${randomNum}`;
    const now = new Date();
    const deliveryDays =
      payload.deliveryMethod === 'express'
        ? 2
        : payload.deliveryMethod === 'atelier-gift'
          ? 3
          : 5;
    const est = new Date(now.getTime() + deliveryDays * 86400000);
    const estimatedDelivery = est.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const record: OrderRecord = {
      ...payload,
      orderNumber,
      createdAt: now.toISOString(),
      estimatedDelivery,
    };

    const existing = readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, []);
    writeStorage(STORAGE_KEYS.ORDERS, [record, ...existing]);
    return record;
  },
};
