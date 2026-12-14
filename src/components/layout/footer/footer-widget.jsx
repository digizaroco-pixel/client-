import Link from "next/link";
import Widget from "@components/ui/widget";
import NewsletterForm from "@components/newsletter";
import {Container, Col, Row, Ul, Li,} from "@bootstrap";
import {WidgetWrapper, SocialIcons} from "./footer.style";
import {SiFacebook, SiTwitter, SiLinkedin, SiPinterest, SiYoutube} from "react-icons/si";
import {useTranslate} from "@utils/i18n";

const FooterWidget = (props) => {
    const t = useTranslate();

    return (
        <WidgetWrapper
            {...props}
            py={[60, 60, 100]}
        >
            <Container>
                <Row>
                    <Col md={6} lg={4}>
                        <Widget
                            title={t("ABOUT US")}
                            mb={[30, null, null, 0]}
                        >
                            <p className="about-text">
                                {t("FormWerk 3D is a 3D printing and laser engraving workshop in Vaterstetten near Munich.")}
                            </p>

                            <SocialIcons mt={15}>
                                <Li inline={true}>
                                    <a href="https://facebook.com" target="_blank" rel="noopener"><SiFacebook/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://twitter.com" target="_blank" rel="noopener"><SiTwitter/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://linkedin.com" target="_blank" rel="noopener"><SiLinkedin/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://youtube.com" target="_blank" rel="noopener"><SiYoutube/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://pinterest.com" target="_blank" rel="noopener"><SiPinterest/></a>
                                </Li>
                            </SocialIcons>
                        </Widget>
                    </Col>

                    <Col sm={6} lg={3}>
                        <Widget
                            title={t("INFORMATION")}
                            mb={[30, null, null, 0]}
                        >
                            <Ul className="widget-list">
                                <Li><Link href="/about">{t("About Us")}</Link></Li>
                                <Li><Link href="/shop">{t("Products")}</Link></Li>
                                <Li><Link href="/contact">{t("Contact")}</Link></Li>
                            </Ul>
                        </Widget>
                    </Col>

                    <Col sm={6} lg={2}>
                        <Widget
                            title={t("MY ACCOUNT")}
                            mb={[30, null, null, 0]}
                        >
                            <Ul className="widget-list">
                                <Li><Link href="/signin">{t("Login")}</Link></Li>
                                <Li><Link href="/cart">{t("My Cart")}</Link></Li>
                                <Li><Link href="/wishlist">{t("Wishlist")}</Link></Li>
                                <Li><Link href="/compare">{t("Compare")}</Link></Li>
                                <Li><Link href="/signin">{t("My Account")}</Link></Li>
                            </Ul>
                        </Widget>
                    </Col>

                    <Col sm={6} lg={3}>
                        <Widget
                            title={t("NEWSLETTER")}
                        >
                            <NewsletterForm/>
                        </Widget>
                    </Col>
                </Row>
            </Container>
        </WidgetWrapper>
    );
};

export default FooterWidget;