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
            pt={[60, 60, 110]}
            pb={[30, 30, 40]}
        >
            <Container>
                <Row className="footer-row">
                    <Col md={6} lg={4}>
                        <Widget
                            title={t("ABOUT US")}
                            mb={[40, null, null, 0]}
                        >
                            <p className="footer-lead">
                                {t("Small-batch 3D prints and custom laser engraving, crafted locally in Bavaria.")}
                            </p>
                            <p className="about-text">
                                {t("FormWerk 3D is a 3D printing and laser engraving workshop in Vaterstetten near Munich.")}
                            </p>

                            <SocialIcons mt={22}>
                                <Li inline={true}>
                                    <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><SiFacebook/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter"><SiTwitter/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn"><SiLinkedin/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><SiYoutube/></a>
                                </Li>
                                <Li inline={true}>
                                    <a href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest"><SiPinterest/></a>
                                </Li>
                            </SocialIcons>
                        </Widget>
                    </Col>

                    <Col sm={4} lg={2}>
                        <Widget
                            title={t("SHOP")}
                            mb={[30, null, null, 0]}
                        >
                            <Ul className="widget-list">
                                <Li><Link href="/collection/lamps">{t("Lamps & Lighting")}</Link></Li>
                                <Li><Link href="/collection/gifts">{t("Gifts")}</Link></Li>
                                <Li><Link href="/collection/laser">{t("Laser Engraving")}</Link></Li>
                                <Li><Link href="/collection/club">{t("Clubs & Awards")}</Link></Li>
                                <Li><Link href="/collection/home">{t("Home & Living")}</Link></Li>
                            </Ul>
                        </Widget>
                    </Col>

                    <Col sm={4} lg={2}>
                        <Widget
                            title={t("INFORMATION")}
                            mb={[30, null, null, 0]}
                        >
                            <Ul className="widget-list">
                                <Li><Link href="/about">{t("About Us")}</Link></Li>
                                <Li><Link href="/shop">{t("Products")}</Link></Li>
                                <Li><Link href="/contact">{t("Contact")}</Link></Li>
                                <Li><Link href="/wishlist">{t("Wishlist")}</Link></Li>
                                <Li><Link href="/cart">{t("My Cart")}</Link></Li>
                            </Ul>
                        </Widget>
                    </Col>

                    <Col sm={4} lg={4}>
                        <Widget
                            title={t("NEWSLETTER")}
                        >
                            <p className="about-text">{t("News and updates from our workshop.")}</p>
                            <NewsletterForm/>
                        </Widget>
                    </Col>
                </Row>
                <div className="footer-wordmark" aria-hidden="true">FormWerk 3D</div>
            </Container>
        </WidgetWrapper>
    );
};

export default FooterWidget;