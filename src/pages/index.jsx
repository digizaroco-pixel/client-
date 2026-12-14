import Head from "next/head";
import Layout from "@components/layout";
import settings from "@data/settings.json";
import LatestBlog from "@components/blog/posts";
import Promotions from "@components/promotions";
import {ProductsTab} from "@components/product/feed";
import {client, blogsQuery, productsQuery, collectionsQuery} from "@graphql";
import {getLocalCollections, getLocalProductEdges, getLocalProducts, hasShopifyCredentials} from "@utils/local-products";
import {useTranslate} from "@utils/i18n";
import {HomePromises, HomeProcess} from "@components/home/homepage-sections";
import {
    HomeAudiences,
    HomeCollections,
    HomeFaq,
    HomeFinalCta,
    HomeHero,
    HomeMarquee,
    HomeServices,
    HomeSpotlight,
    HomeWorkshop
} from "@components/home/premium-sections";

const Home = ({blogs, products}) => {
    const t = useTranslate();

    return (
        <Layout>
            <Head>
                <title>{t(settings?.title)}</title>
                <meta name="description" content={t(settings?.description)}/>
            </Head>

            <HomeHero/>

            <HomeMarquee/>

            <HomePromises/>

            <HomeCollections/>

            <ProductsTab products={products} limit={8}/>

            <HomeSpotlight products={products}/>

            <HomeServices/>

            <HomeAudiences/>

            <Promotions/>

            <HomeProcess/>

            <HomeWorkshop/>

            <HomeFaq/>

            <HomeFinalCta/>

            <LatestBlog posts={blogs} pt={[60, 60, 100]}/>
        </Layout>
    );
};

export const getStaticProps = async ({locale}) => {
    if (!hasShopifyCredentials()) {
        return {
            props: {
                blogs: [],
                products: getLocalProductEdges(getLocalProducts(locale)),
                collections: getLocalCollections(locale),
            },
            revalidate: 60,
        };
    }

    const blogsData = await client(blogsQuery(4)),
        blogs = blogsData?.blogs?.edges[0]?.node?.articles?.edges || [],
        productsData = await client(productsQuery(50)),
        products = productsData?.products?.edges || [],
        collectionsData = await client(collectionsQuery(5)),
        collections = collectionsData?.collections?.edges || [];

    return {
        props: {
            blogs,
            products,
            collections,
        },
        revalidate: 60,
    };
};

export default Home;
