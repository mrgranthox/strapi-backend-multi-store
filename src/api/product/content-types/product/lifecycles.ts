/**
 * product lifecycle hooks
 */

export default {
  async afterCreate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendProductWebhook('entry.create', result);
      console.log('Product created and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send product creation webhook:', error);
    }
  },

  async afterUpdate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendProductWebhook('entry.update', result);
      console.log('Product updated and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send product update webhook:', error);
    }
  },

  async afterDelete(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendProductWebhook('entry.delete', result);
      console.log('Product deleted and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send product deletion webhook:', error);
    }
  },
};
