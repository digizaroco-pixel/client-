import Head from "next/head";
import settings from "@data/settings";
import Layout from "@components/layout";
import {client, productsQuery} from "@graphql";
import ShopProductsFeed from "@components/shop";
import EmptyProduct from "@components/ui/empty";
import Breadcrumb from "@components/ui/breadcrumb";
import {getLocalProductEdges, getLocalProducts, hasShopifyCredentials, sortLocalProducts} from "@utils/local-products";
import {useTranslate} from "@utils/i18n";

const SearchPage = ({products}) => {
    const t = useTranslate();

    return (
        <Layout>
            <Head>
                <title>{t("Search") + ": " + products?.length + " " + t("products") + " " + t(settings?.title)}</title>
                <meta name="description" content={t(settings?.description)}/>
            </Head>

            <Breadcrumb
                py={[40, 80]}
                mb={[60, null, 100]}
                pageTitle="Search"
            />

            {products?.length ? (
                <ShopProductsFeed products={products}/>
            ) : (
                <EmptyProduct/>
            )}
        </Layout>
    );
};

export const getServerSideProps = async ({params, query, locale}) => {
    const {param} = params;
    const {sort} = query;
    if (!hasShopifyCredentials()) {
        const matchingProducts = getLocalProducts(locale).filter((product) => (
            `${product.title} ${product.description}`.toLowerCase().includes(param.toLowerCase())
        ));

        return {
            props: {
                products: getLocalProductEdges(sortLocalProducts(matchingProducts, sort, locale)),
            },
        };
    }

    const sortKey = sort?.split("-")[0].toUpperCase();
    const reverse = sort?.split("-")[1] !== "ascending";
    const products = await client(productsQuery(20, sortKey, reverse, param));

    return {
        props: {
            products: products?.products?.edges
        }
    };
};

export default SearchPage;
