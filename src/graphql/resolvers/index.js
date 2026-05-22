const db = require('../../database/db');

const resolvers = {
    Query: {
        poets:     async () => await db.select().table('Poet'),
        poems:     async () => await db.select().table('Poem'),
        customers: async () => await db.select().table('Customer'),
        getPoetPoem: async () => {
            const result = await db.raw('CALL getPoetPoem()');
            return result[0][0];
        },
        getPoet: async (_, { poet_code }) => await db('Poet').where({ poet_code }).first(),
    },

    Mutation: {
        addPoet: async (_, args) => {
            const [poet_code] = await db('Poet').insert(args);
            return await db('Poet').where({ poet_code }).first();
        },

        addPoem: async (_, args) => {
            const [poem_code] = await db('Poem').insert(args);
            return await db('Poem').where({ poem_code }).first();
        },

        addCustomer: async (_, args) => {
            const [customer_code] = await db('Customer').insert(args);
            return await db('Customer').where({ customer_code }).first();
        },

        addSale: async (_, args) => {
            const [sale_code] = await db('Sale').insert(args);
            return await db('Sale').where({ sale_code }).first();
        },

        updateCustomer: async (_, { customer_code, ...rest }) => {
            await db('Customer').where({ customer_code }).update(rest);
            return await db('Customer').where({ customer_code }).first();
        },

        updatePublication: async (_, { publication_code, ...rest }) => {
            await db('Publication').where({ publication_code }).update(rest);
            return await db('Publication').where({ publication_code }).first();
        },

        updateSale: async (_, { sale_code, ...rest }) => {
            await db('Sale').where({ sale_code }).update(rest);
            return await db('Sale').where({ sale_code }).first();
        },

        deletePoemPublication: async (_, { poem_code, publication_code }) => {
            await db('Poem_Publication').where({ poem_code, publication_code }).del();
            return `Registro eliminado: poem_code=${poem_code}, publication_code=${publication_code}`;
        },

        deleteSalePublication: async (_, { sale_code, publication_code }) => {
            await db('Sale_Publication').where({ sale_code, publication_code }).del();
            return `Registro eliminado: sale_code=${sale_code}, publication_code=${publication_code}`;
        },
    },
};

module.exports = resolvers;
