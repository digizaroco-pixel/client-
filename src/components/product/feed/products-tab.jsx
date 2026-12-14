import cn from "classnames";
import {useState} from "react";
import PropTypes from 'prop-types';
import Loader from "@components/ui/loader";
import EmptyProduct from "@components/ui/empty";
import ProductCard from "@components/product/card";
import SectionTitle from "@components/ui/section-title";
import {Tab, Tabs, TabList, TabPanel} from "react-tabs";
import {Col, Container, Row} from "@bootstrap-styled/v4";
import {ProductNav} from "@components/product/feed/style";
import {useTranslate} from "@utils/i18n";
import Button from "@components/ui/button";

const productNav = [
    {
        key: "all",
        title: "All Products",
    },
    {
        key: "gifts",
        title: "Personalised Gifts",
    },
    {
        key: "home",
        title: "Home & Living",
    },
    {
        key: "laser",
        title: "Laser Engraving",
    }
]

const ProductsTab = ({products, limit = 8, className}) => {
    const [data, setData] = useState(products);
    const t = useTranslate();

    const onHandler = (key) => {
        if (key === "all") {
            setData(products);
            return;
        }

        const collectionHandles = key === "home" ? ["home", "lamps"] : [key];
        setData(products.filter(({node: product}) => (
            product?.collections?.edges?.some(({node: collection}) => (
                collectionHandles.includes(collection?.handle)
            )) || product?.tags?.some(tag => collectionHandles.includes(tag))
        )));
    }

    return (
        <div className={cn(className)}>
            <Container>
                <Row>
                    <Col xs={12}>
                        <SectionTitle
                            mb={42}
                            align="center"
                            title={t("Our Products")}
                            content={t("Discover custom 3D-printed pieces and laser-engraved gifts, made locally in Bavaria.")}
                        />
                    </Col>
                </Row>

                {(!data) && <Loader/>}

                {data && (
                    <Tabs>
                        <ProductNav mb={[30, null, 55]} align="center">
                            <TabList>
                                {productNav.map(item => (
                                    <Tab
                                        key={item?.key}
                                        onClick={() => onHandler(item?.key)}
                                    >
                                        {t(item?.title)}
                                    </Tab>
                                ))}
                            </TabList>
                        </ProductNav>

                        {productNav.map(item => (
                            <TabPanel key={item?.key}>
                                <Row className="products-grid-mobile mtn-30">
                                    {data?.length > 0 ? (
                                        data?.slice(0, limit)?.map(product => (
                                            <Col xs={6} md={4} lg={3} key={product?.node?.id}>
                                                <ProductCard product={product?.node}/>
                                            </Col>
                                        ))
                                    ) : (
                                        <div className="w-100">
                                            <EmptyProduct/>
                                        </div>
                                    )}
                                </Row>
                            </TabPanel>
                        ))}
                    </Tabs>
                )}
                <div className="text-center mt-5">
                    <Button
                        tag="a"
                        href="/shop"
                        bg="primary"
                        color="white"
                        hvrBg="secondary"
                    >
                        {t("Browse all products")}
                    </Button>
                </div>
            </Container>
        </div>
    );
}

ProductsTab.propTypes = {
    products: PropTypes.array.isRequired,
};


export default ProductsTab;
