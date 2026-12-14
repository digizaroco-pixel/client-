import Head from "next/head";
import settings from "@data/settings";
import Layout from "@components/layout";
import ShopProductsFeed from "@components/shop";
import EmptyProduct from "@components/ui/empty";
import {client, collectionQuery} from "@graphql";
import Breadcrumb from "@components/ui/breadcrumb";
import {getLocalCollection, getLocalProductEdges, hasShopifyCredentials, sortLocalProducts} from "@utils/local-products";
import {useTranslate} from "@utils/i18n";

const CollectionPage = ({collection}) => {
    const t = useTranslate();

    return (
        <Layout>
            <Head>
                <title>{collection?.title + " " + t("Products") + " :: " + t(settings?.title)}</title>
                <meta name="description" content={t(settings?.description)}/>
            </Head>

            <Breadcrumb
                py={[40, 80]}
                mb={[60, null, 100]}
                pageTitle={collection?.title}
            />

            {collection?.products?.length ? (
                <ShopProductsFeed products={collection?.products}/>
            ) : (
                <EmptyProduct/>
            )}
        </Layout>
    );
};

export const getServerSideProps = async ({params, query, locale}) => {
    const {slug} = params;
    const {sort} = query;
    if (!hasShopifyCredentials()) {
        const localCollection = getLocalCollection(slug, locale);
        if (!localCollection) {
            return {notFound: true};
        }

        return {
            props: {
                collection: {
                    ...localCollection,
                    products: getLocalProductEdges(sortLocalProducts(
                        localCollection.products.map(({node}) => node),
                        sort,
                        locale
                    )),
                },
            },
        };
    }

    const sortKey = sort?.split("-")[0].toUpperCase();
    const reverse = sort?.split("-")[1] !== "ascending";
    const collectionData = await client(collectionQuery(slug, sortKey, reverse));

    return {
        props: {
            collection: {
                title: collectionData?.collectionByHandle?.title,
                products: collectionData?.collectionByHandle?.products?.edges,
            },
        }
    };
};

export default CollectionPage;
