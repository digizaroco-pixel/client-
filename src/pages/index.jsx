import Head from "next/head";
import Layout from "@components/layout";
import settings from "@data/settings.json";
import LatestBlog from "@components/blog/posts";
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
import {
    HomeBudget,
    HomeLookbook,
    HomeManifesto,
    HomeOccasions,
    HomePersonalise
} from "@components/home/premium-extras";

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

            <HomeManifesto/>

            <HomeSpotlight products={products}/>

            <HomeServices/>

            <HomePersonalise/>

            <HomeBudget products={products}/>

            <HomeAudiences/>

            <HomeOccasions products={products}/>

            <HomeProcess/>

            <HomeLookbook products={products}/>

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
