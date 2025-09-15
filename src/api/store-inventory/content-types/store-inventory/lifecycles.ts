/**
 * store-inventory lifecycle hooks
 */

export default {
  async afterCreate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendInventoryWebhook('entry.create', result);
      console.log('Store inventory created and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send inventory creation webhook:', error);
    }
  },

  async afterUpdate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendInventoryWebhook('entry.update', result);
      console.log('Store inventory updated and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send inventory update webhook:', error);
    }
  },
};
