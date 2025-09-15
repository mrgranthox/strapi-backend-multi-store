/**
 * promotion lifecycle hooks
 */

export default {
  async afterCreate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendPromotionWebhook('entry.create', result);
      console.log('Promotion created and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send promotion creation webhook:', error);
    }
  },

  async afterUpdate(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendPromotionWebhook('entry.update', result);
      console.log('Promotion updated and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send promotion update webhook:', error);
    }
  },

  async afterDelete(event) {
    const { result } = event;
    
    try {
      const webhookService = strapi.service('api::webhook.webhook');
      await webhookService.sendPromotionWebhook('entry.delete', result);
      console.log('Promotion deleted and webhook sent:', result.id);
    } catch (error) {
      console.error('Failed to send promotion deletion webhook:', error);
    }
  },
};
