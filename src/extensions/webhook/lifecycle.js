strapi.db.lifecycles.subscribe({
  models: [
    "api::product.product",
    "api::store-inventory.store-inventory",
    "api::promotion.promotion",
  ],
  afterCreate(event) {
    strapi.log.info("Created", event.model.uid, event.result.id);
  },
  afterUpdate(event) {
    strapi.log.info("Updated", event.model.uid, event.result.id);
  },
  afterDelete(event) {
    strapi.log.info("Deleted", event.model.uid, event.result.id);
  },
});
