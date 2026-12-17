import sourceProducts from "@data/products.json";
import {translate} from "@utils/i18n";

const imagePaths = {
    "bayern-coaster": ["/images/products/bayern-coaster.jpg"],
    bookmark: [
        "/images/products/bookmark-1.jpg",
        "/images/products/bookmark-2.jpg",
    ],
    crate: ["/images/products/crate.jpg"],
    fidget: [
        "/images/products/fidget-1.jpg",
        "/images/products/fidget-2.jpg",
        "/images/products/fidget-3.jpg",
    ],
    glass: ["/images/products/glass.jpg"],
    keychain: [
        "/images/products/keychain-1.jpg",
        "/images/products/keychain-2.jpg",
        "/images/products/keychain-3.jpg",
    ],
    "lamp-pattern": [
        "/images/products/lamp-pattern.jpg",
        "/images/products/lamp-pattern-gold.jpg",
        "/images/products/lamp-pattern-3.jpg",
        "/images/products/lamp-pattern-4.jpg",
        "/images/products/lamp-pattern-5.jpg",
        "/images/products/lamp-pattern-6.jpg",
        "/images/products/lamp-pattern-7.jpg",
        "/images/products/lamp-pattern-8.jpg",
    ],
    "lamp-stand": ["/images/products/lamp-stand.jpg"],
    "floor-lamp-rosewood": [
        "/images/products/floor-lamp-rosewood-1.jpg",
        "/images/products/floor-lamp-rosewood-2.jpg",
        "/images/products/floor-lamp-rosewood-3.jpg",
        "/images/products/floor-lamp-rosewood-4.jpg",
        "/images/products/floor-lamp-rosewood-5.jpg",
    ],
    "flame-lamp": [
        "/images/products/flame-lamp-1.jpg",
        "/images/products/flame-lamp-2.jpg",
        "/images/products/flame-lamp-3.jpg",
        "/images/products/flame-lamp-4.jpg",
    ],
    owl: [
        "/images/products/owl-1.jpg",
        "/images/products/owl-2.jpg",
        "/images/products/owl-3.jpg",
    ],
    witch: [
        "/images/products/witch-1.jpg",
        "/images/products/witch-2.jpg",
        "/images/products/witch-3.jpg",
        "/images/products/witch-4.jpg",
    ],
    weathervane: [
        "/images/products/weathervane-1.jpg",
        "/images/products/weathervane-2.jpg",
        "/images/products/weathervane-3.jpg",
    ],
    chessboard: ["/images/products/chessboard-1.jpg"],
    letters: [
        "/images/products/letters-1.jpg",
        "/images/products/letters-2.jpg",
    ],
    bins: [
        "/images/products/bins-1.jpg",
        "/images/products/bins-2.jpg",
        "/images/products/bins-3.jpg",
    ],
    "organiser-case": [
        "/images/products/organiser-case-1.jpg",
        "/images/products/organiser-case-2.jpg",
        "/images/products/organiser-case-3.jpg",
        "/images/products/organiser-case-4.jpg",
    ],
    "cutting-board": ["/images/products/cutting-board-1.jpg"],
    ownitem: [
        "/images/products/ownitem-1.jpg",
        "/images/products/ownitem-2.jpg",
        "/images/products/ownitem-3.jpg",
        "/images/products/ownitem-4.jpg",
    ],
    planter: ["/images/products/planter.jpg"],
    pumpkin: ["/images/products/pumpkin.jpg"],
    rack: ["/images/products/rack.jpg"],
    reaper: ["/images/products/reaper.jpg"],
    "slate-coaster": ["/images/products/slate-coaster.jpg"],
    trophy: [
        "/images/products/trophy-1.jpg",
        "/images/products/trophy-2.jpg",
        "/images/products/trophy-3.jpg",
    ],
    woodsign: [
        "/images/products/woodsign-1.jpg",
        "/images/products/woodsign-2.jpg",
        "/images/products/woodsign-3.jpg",
    ],
};

const emojiByProduct = {
    trophy: "🏆",
};

const collectionTitles = {
    lamps: "Lamps & Lighting",
    gifts: "Gifts",
    home: "Home & Living",
    laser: "Laser Engraving",
    club: "Clubs & Awards",
    seasonal: "Seasonal",
    business: "Business",
    kids: "Kids",
    students: "Students",
    tech: "Phone & Tech",
    tools: "Tools & Storage",
    regional: "Regional Gifts",
    games: "Games",
    garden: "Garden",
    wedding: "Weddings",
    pets: "Pets",
};

const collectionImagePaths = {
    gifts: "/images/collections/gifts.jpg",
    home: "/images/collections/home.jpg",
    lamps: "/images/collections/lamps.jpg",
    laser: "/images/collections/laser-engraving.jpg",
};

const escapeHtml = (value) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const getLocalProducts = (locale = "de") => sourceProducts.map((sourceProduct) => {
    const categoryHandles = sourceProduct.cat.split(/\s+/);
    const options = sourceProduct.variants.map((variant) => variant[locale]);
    const title = sourceProduct[`n_${locale}`];
    const description = sourceProduct[`d_${locale}`];
    const collections = categoryHandles.map((handle) => ({
        node: {
            id: `local-collection-${handle}`,
            handle,
        },
    }));

    return {
        id: `local-product-${sourceProduct.id}`,
        handle: sourceProduct.id,
        title,
        description,
        descriptionHtml: `<p>${escapeHtml(description)}</p>`,
        emoji: sourceProduct.emo || emojiByProduct[sourceProduct.id] || "🛍️",
        tags: [...categoryHandles, sourceProduct.tag.toLowerCase()],
        options: [{
            id: `local-option-${sourceProduct.id}`,
            name: translate("Choose an option", locale),
            values: options,
        }],
        variants: {
            edges: sourceProduct.variants.map((variant, index) => ({
                node: {
                    id: `local-variant-${sourceProduct.id}-${index + 1}`,
                    sku: `${sourceProduct.id}-${index + 1}`,
                    title: variant[locale],
                    quantityAvailable: 100,
                    priceV2: {
                        amount: variant.p.toFixed(2),
                        currencyCode: "EUR",
                    },
                    compareAtPriceV2: null,
                    selectedOptions: [{
                        name: translate("Choose an option", locale),
                        value: variant[locale],
                    }],
                },
            })),
        },
        images: {
            edges: (imagePaths[sourceProduct.id] || []).map((image, index) => ({
                node: {
                    id: `local-image-${sourceProduct.id}-${index + 1}`,
                    originalSrc: image,
                },
            })),
        },
        collections: {
            edges: collections,
        },
    };
});

export const localProducts = getLocalProducts();

export const hasShopifyCredentials = () => Boolean(
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_NAME &&
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN &&
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_NAME !== "your store name" &&
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN !== "your store access token"
);

export const getLocalProductEdges = (products = localProducts) => (
    products.map((node) => ({node}))
);

export const getLocalProductByHandle = (handle, locale = "de") => (
    getLocalProducts(locale).find((product) => product.handle === handle)
);

export const getLocalProductsByCollection = (handle, locale = "de") => (
    getLocalProducts(locale).filter((product) => product.collections.edges.some(
        ({node}) => node.handle === handle
    ))
);

export const sortLocalProducts = (products, sort, locale = "de") => {
    const [sortKey, direction] = (sort || "").split("-");
    const sortedProducts = [...products];
    const multiplier = direction === "descending" ? -1 : 1;

    if (sortKey === "title") {
        sortedProducts.sort((a, b) => a.title.localeCompare(b.title, locale) * multiplier);
    } else if (sortKey === "price") {
        sortedProducts.sort((a, b) => (
            Number(a.variants.edges[0].node.priceV2.amount) -
            Number(b.variants.edges[0].node.priceV2.amount)
        ) * multiplier);
    }

    return sortedProducts;
};

const categoryHandles = Object.keys(collectionTitles);

export const getLocalCollection = (handle, locale = "de") => {
    if (!categoryHandles.includes(handle)) {
        return null;
    }

    const products = getLocalProductsByCollection(handle, locale);
    const productWithImage = products.find((product) => product.images.edges.length);
    const originalSrc = collectionImagePaths[handle] ||
        productWithImage?.images.edges[0]?.node?.originalSrc;

    return {
        handle,
        title: translate(collectionTitles[handle], locale),
        products: getLocalProductEdges(products),
        image: originalSrc ? {originalSrc} : null,
    };
};

export const getLocalCollections = (locale = "de") => (
    ["lamps", "gifts", "home", "laser", "seasonal"]
        .map((handle) => ({node: getLocalCollection(handle, locale)}))
        .filter(Boolean)
);
