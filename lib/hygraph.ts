import { Graffle } from 'graffle';

const url = process.env.HYGRAPH_ENDPOINT;
if (!url) throw new Error('HYGRAPH_ENDPOINT is not set');

const hygraphClient = Graffle.create().transport({ url });

export const QUERIES = {
  twistickMetadata: hygraphClient.gql(`
    query TwistickMetadata {
      metadata(where: {id: "cmy0daoqx9rwx07plrzr1rgpu"}) {
        description
        title
      }
    }
  `),
  twistickHeader: hygraphClient.gql(`
    query TwistickHeader {
      header(where: {id: "cmy0hdezwajna07pljiy4m1pl"}) {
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
        callToActionText
        callToActionEmail
        callToActionEmailSubject
      }
    }
  `),
};
