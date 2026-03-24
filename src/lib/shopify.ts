import { toast } from "sonner";
import type { CartItem } from "@/stores/cartStore";

const SHOPIFY_API_VERSION = '2025-07';
const SHOPIFY_STORE_PERMANENT_DOMAIN = 'compassionate-compass-hub-t8hdl.myshopify.com';
const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
const SHOPIFY_STOREFRONT_TOKEN = 'f6ce9bf4beeb074d2e7463e7bd1b0706';

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    tags?: string[];
    productType?: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          availableForSale: boolean;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
        };
      }>;
    };
    options: Array<{
      name: string;
      values: string[];
    }>;
    metafields?: Array<{
      key: string;
      value: string;
      namespace: string;
    }>;
  };
}

// Helper function to get title in the right language
export function getLocalizedTitle(product: ShopifyProduct, language: string): string {
  const { node } = product;
  
  // Check if metafields exist with translations
  if (node.metafields) {
    const titleKey = `title_${language}`;
    const metafield = node.metafields.find(
      (mf) => mf && mf.namespace === 'translations' && mf.key === titleKey
    );
    
    if (metafield && metafield.value) {
      return metafield.value;
    }
  }
  
  // Fallback to default title
  return node.title;
}

// Helper function to get description in the right language
export function getLocalizedDescription(product: ShopifyProduct, language: string): string {
  const { node } = product;
  
  // Check if metafields exist with translations
  if (node.metafields) {
    const descriptionKey = `description_${language}`;
    const metafield = node.metafields.find(
      (mf) => mf && mf.namespace === 'translations' && mf.key === descriptionKey
    );
    
    if (metafield && metafield.value) {
      return metafield.value;
    }
  }
  
  // Fallback to default description
  return node.description;
}

export async function storefrontApiRequest(query: string, variables: any = {}) {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (response.status === 402) {
    toast.error("Shopify: Payment required", {
      description: "Shopify API access requires an active Shopify billing plan. Visit https://admin.shopify.com to upgrade.",
    });
    return;
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  if (data.errors) {
    throw new Error(`Error calling Shopify: ${data.errors.map((e: any) => e.message).join(', ')}`);
  }

  return data;
}

const STOREFRONT_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          description
          handle
          tags
          productType
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                availableForSale
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
          options {
            name
            values
          }
          metafields(identifiers: [
            { namespace: "translations", key: "title_en" }
            { namespace: "translations", key: "title_he" }
            { namespace: "translations", key: "title_ru" }
            { namespace: "translations", key: "title_ar" }
            { namespace: "translations", key: "title_fr" }
            { namespace: "translations", key: "title_am" }
            { namespace: "translations", key: "description_en" }
            { namespace: "translations", key: "description_he" }
            { namespace: "translations", key: "description_ru" }
            { namespace: "translations", key: "description_ar" }
            { namespace: "translations", key: "description_fr" }
            { namespace: "translations", key: "description_am" }
          ]) {
            key
            value
            namespace
          }
        }
      }
    }
  }
`;

export async function getProducts(first: number = 50, query?: string) {
  const data = await storefrontApiRequest(STOREFRONT_QUERY, { first, query });
  return data?.data?.products?.edges || [];
}

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      handle
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        name
        values
      }
      metafields(identifiers: [
        { namespace: "translations", key: "title_en" }
        { namespace: "translations", key: "title_he" }
        { namespace: "translations", key: "title_ru" }
        { namespace: "translations", key: "title_ar" }
        { namespace: "translations", key: "title_fr" }
        { namespace: "translations", key: "title_am" }
        { namespace: "translations", key: "description_en" }
        { namespace: "translations", key: "description_he" }
        { namespace: "translations", key: "description_ru" }
        { namespace: "translations", key: "description_ar" }
        { namespace: "translations", key: "description_fr" }
        { namespace: "translations", key: "description_am" }
      ]) {
        key
        value
        namespace
      }
    }
  }
`;

export async function getProductByHandle(handle: string) {
  const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
  return data?.data?.product;
}

const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                  product {
                    title
                    handle
                  }
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export async function createStorefrontCheckout(items: CartItem[]): Promise<string> {
  try {
    const lines = items.map(item => ({
      quantity: item.quantity,
      merchandiseId: item.variantId,
    }));

    const cartData = await storefrontApiRequest(CART_CREATE_MUTATION, {
      input: {
        lines,
      },
    });

    if (cartData.data.cartCreate.userErrors.length > 0) {
      throw new Error(`Cart creation failed: ${cartData.data.cartCreate.userErrors.map((e: any) => e.message).join(', ')}`);
    }

    const cart = cartData.data.cartCreate.cart;
    
    if (!cart.checkoutUrl) {
      throw new Error('No checkout URL returned from Shopify');
    }

    const url = new URL(cart.checkoutUrl);
    url.searchParams.set('channel', 'online_store');
    const checkoutUrl = url.toString();
    return checkoutUrl;
  } catch (error) {
    console.error('Error creating storefront checkout:', error);
    throw error;
  }
}
