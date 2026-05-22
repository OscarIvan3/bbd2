const { gql } = require('apollo-server');

const typeDefs = gql`
    type Poet {
        poet_code        : ID!
        first_name       : String
        surname          : String
        address          : String
        postcode         : String
        telephone_number : String
    }

    type Poem {
        poem_code     : ID!
        poem_title    : String
        poem_contents : String
        poet_code     : ID
    }

    type Publication {
        publication_code : ID!
        title            : String
        price            : Float
    }

    type Customer {
        customer_code    : ID!
        first_name       : String
        surname          : String
        address          : String
        postcode         : String
        telephone_number : String
    }

    type Sale {
        sale_code     : ID!
        date          : String
        amount        : Float
        customer_code : ID
    }

    type PoetPoem {
        poet_code     : ID
        first_name    : String
        surname       : String
        poem_code     : ID
        poem_title    : String
        poem_contents : String
    }

    type Query {
        poets       : [Poet]
        poems       : [Poem]
        customers   : [Customer]
        getPoetPoem : [PoetPoem]
        getPoet(poet_code: ID!): Poet
    }

    type Mutation {
        addPoet(first_name: String, surname: String, address: String, postcode: String, telephone_number: String): Poet
        addPoem(poem_title: String, poem_contents: String, poet_code: ID): Poem
        addCustomer(first_name: String, surname: String, address: String, postcode: String, telephone_number: String): Customer
        addSale(date: String, amount: Float, customer_code: ID): Sale

        updateCustomer(customer_code: ID!, first_name: String, surname: String, address: String, postcode: String, telephone_number: String): Customer
        updatePublication(publication_code: ID!, title: String, price: Float): Publication
        updateSale(sale_code: ID!, date: String, amount: Float, customer_code: ID): Sale

        deletePoemPublication(poem_code: ID!, publication_code: ID!): String
        deleteSalePublication(sale_code: ID!, publication_code: ID!): String
    }
`;

module.exports = typeDefs;
