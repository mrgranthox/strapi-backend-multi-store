export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Create custom roles
    await createCustomRoles(strapi);
    
    // Seed data
    if (process.env.NODE_ENV === 'development' || process.env.SEED_DATA === 'true') {
      const seedData = await import('../seed/index');
      await seedData.default(strapi);
    }
  },
};

async function createCustomRoles(strapi) {
  const roleService = strapi.plugin('users-permissions').service('role');
  
  // Define custom roles
  const customRoles = [
    {
      name: 'super_admin',
      description: 'Super administrator with full access to all features',
      type: 'super_admin',
    },
    {
      name: 'content_editor',
      description: 'Content editor with access to manage CMS content',
      type: 'content_editor',
    },
    {
      name: 'store_manager',
      description: 'Store manager with access to store-specific content',
      type: 'store_manager',
    },
  ];

  for (const roleData of customRoles) {
    try {
      const existingRole = await strapi.query('plugin::users-permissions.role').findOne({
        where: { type: roleData.type },
      });

      if (!existingRole) {
        await roleService.createRole({
          ...roleData,
          permissions: [],
        });
        console.log(`Created role: ${roleData.name}`);
      }
    } catch (error) {
      console.error(`Error creating role ${roleData.name}:`, error);
    }
  }

  // Set up permissions for content_editor role
  await setupContentEditorPermissions(strapi);
  
  // Set up permissions for store_manager role
  await setupStoreManagerPermissions(strapi);
}

async function setupContentEditorPermissions(strapi) {
  try {
    const contentEditorRole = await strapi.query('plugin::users-permissions.role').findOne({
      where: { type: 'content_editor' },
    });

    if (contentEditorRole) {
      // Content types that content editors can manage
      const contentTypes = ['product', 'category', 'banner', 'promotion', 'store'];
      
      for (const contentType of contentTypes) {
        const actions = ['create', 'read', 'update', 'delete'];
        
        for (const action of actions) {
          try {
            await strapi.query('plugin::users-permissions.permission').create({
              data: {
                action: `api::${contentType}.${contentType}.${action}`,
                role: contentEditorRole.id,
              },
            });
          } catch (permError) {
            // Permission might already exist, continue
            console.log(`Permission ${action} for ${contentType} might already exist`);
          }
        }
      }
      
      console.log('Set up permissions for content_editor role');
    }
  } catch (error) {
    console.error('Error setting up content editor permissions:', error);
  }
}

async function setupStoreManagerPermissions(strapi) {
  try {
    const storeManagerRole = await strapi.query('plugin::users-permissions.role').findOne({
      where: { type: 'store_manager' },
    });

    if (storeManagerRole) {
      // Store managers can read all content and manage store inventory
      const readContentTypes = ['product', 'category', 'banner', 'promotion', 'store'];
      const manageContentTypes = ['store-inventory'];
      
      // Read permissions for all content
      for (const contentType of readContentTypes) {
        try {
          await strapi.query('plugin::users-permissions.permission').create({
            data: {
              action: `api::${contentType}.${contentType}.read`,
              role: storeManagerRole.id,
            },
          });
        } catch (permError) {
          console.log(`Read permission for ${contentType} might already exist`);
        }
      }
      
      // Full permissions for store inventory
      for (const contentType of manageContentTypes) {
        const actions = ['create', 'read', 'update', 'delete'];
        
        for (const action of actions) {
          try {
            await strapi.query('plugin::users-permissions.permission').create({
              data: {
                action: `api::${contentType}.${contentType}.${action}`,
                role: storeManagerRole.id,
              },
            });
          } catch (permError) {
            console.log(`Permission ${action} for ${contentType} might already exist`);
          }
        }
      }
      
      console.log('Set up permissions for store_manager role');
    }
  } catch (error) {
    console.error('Error setting up store manager permissions:', error);
  }
}