import { Graffle } from 'graffle';

const url = process.env.HYGRAPH_ENDPOINT;
if (!url) throw new Error('HYGRAPH_ENDPOINT is not set');

const hygraphClient = Graffle.create().transport({ url });

export const QUERIES = {
  twistickMetadata: hygraphClient.gql(`
    query MyQuery {
      metadata(where: {id: "cmy0daoqx9rwx07plrzr1rgpu"}) {
        description
        title
      }
    }
  `),
  homePage: hygraphClient.gql(`
    query HomePage {
      page(where: {slug: "home"}) {
        heading
        subheading
        richText {
          raw
        }
      }
    }
  `),
};
