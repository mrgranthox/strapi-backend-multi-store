/**
 * webhook service
 */

import { factories } from '@strapi/strapi';
import axios from 'axios';

export default factories.createCoreService('api::webhook.webhook' as any, ({ strapi }) => ({
  async sendWebhook(url: string, data: any, secret: string) {
    try {
      const headers = {
        'Content-Type': 'application/json',
        'X-Webhook-Secret': secret,
        'User-Agent': 'Strapi-Webhook/1.0',
      };

      const response = await axios.post(url, data, { headers });
      console.log(`Webhook sent successfully to ${url}:`, response.status);
      return response;
    } catch (error: any) {
      console.error(`Failed to send webhook to ${url}:`, error.message);
      throw error;
    }
  },

  async sendProductWebhook(event: string, data: any) {
    const webhookUrl = process.env.BACKEND_WEBHOOK_URL + '/webhooks/product-updated';
    const secret = process.env.STRAPI_WEBHOOK_SECRET;
    
    const payload = {
      event,
      data,
      timestamp: new Date().toISOString(),
      source: 'strapi-cms',
    };

    return this.sendWebhook(webhookUrl, payload, secret);
  },

  async sendInventoryWebhook(event: string, data: any) {
    const webhookUrl = process.env.BACKEND_WEBHOOK_URL + '/webhooks/inventory-updated';
    const secret = process.env.STRAPI_WEBHOOK_SECRET;
    
    const payload = {
      event,
      data,
      timestamp: new Date().toISOString(),
      source: 'strapi-cms',
    };

    return this.sendWebhook(webhookUrl, payload, secret);
  },

  async sendPromotionWebhook(event: string, data: any) {
    const webhookUrl = process.env.BACKEND_WEBHOOK_URL + '/webhooks/promotion-updated';
    const secret = process.env.STRAPI_WEBHOOK_SECRET;
    
    const payload = {
      event,
      data,
      timestamp: new Date().toISOString(),
      source: 'strapi-cms',
    };

    return this.sendWebhook(webhookUrl, payload, secret);
  },
}));
