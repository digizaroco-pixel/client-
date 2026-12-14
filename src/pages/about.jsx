import Head from "next/head";
import Link from "next/link";
import settings from "@data/settings";
import Layout from "@components/layout";
import Image from "@components/ui/image";
import {Container, Col, Row} from "@bootstrap";
import Breadcrumb from "@components/ui/breadcrumb";
import {useTranslate} from "@utils/i18n";

const AboutPage = () => {
    const t = useTranslate();

    return (
        <Layout>
            <Head>
                <title>{t("About Us") + " :: " + settings?.title}</title>
                <meta
                    name="description"
                    content={t("FormWerk 3D is a 3D printing and laser engraving workshop in Vaterstetten near Munich. We turn ideas into lamps, personalised gifts, trophies, spare parts and more.")}
                />
            </Head>

            <Breadcrumb
                py={[40, 80]}
                mb={[60, null, 100]}
                pageTitle="About Us"
            />


            <section className="about-page-wrapper">
                <Container>
                    <h2>{t("A small workshop with big ideas")}</h2>
                    <p>{t("FormWerk 3D is a 3D printing and laser engraving workshop in Vaterstetten near Munich. We turn ideas into lamps, personalised gifts, trophies, spare parts and more.")}</p>
                </Container>

                <Container fluid className="mt-3 mt-md-5">
                    <Row>
                        <Col md={6}>
                            <figure>
                                <Image
                                    width={950}
                                    height={600}
                                    alt={t("Asanoha pattern lamp made with 3D printing")}
                                    src="/images/products/lamp-pattern.jpg"
                                />
                            </figure>
                        </Col>

                        <Col md={6}>
                            <figure>
                                <Image
                                    width={950}
                                    height={600}
                                    alt={t("Laser engraved drinking glass")}
                                    src="/images/products/glass.jpg"
                                />
                            </figure>
                        </Col>
                    </Row>
                </Container>

                <Container className="mt-3 mt-md-5">
                    <Row>
                        <Col lg={6} className="mb-5 mb-lg-0">
                            <div className="about-store">
                                <h4>{t("OUR STORY")}</h4>
                                <p>{t("We started with a simple idea: things you imagine should be possible to hold in your hands. From a lamp that fills a room with a warm pattern to a trophy, a replacement part or a personalised gift, each piece is made with care.")}</p>
                                <p>{t("Today, we bring 3D printing, laser engraving and 3D design together in one workshop, serving families, students, clubs, schools and businesses.")}</p>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="about-store">
                                <h4>{t("WHAT WE STAND FOR")}</h4>
                                <p>{t("Personal service, local production and honest advice matter to us. We discuss your idea with you and provide a fixed-price quote before work begins—nothing is printed until you approve it.")}</p>
                                <p>{t("We make pieces to order, from one-off gifts to small series, with pickup available by arrangement in Vaterstetten.")}</p>
                            </div>
                        </Col>
                    </Row>

                    <Row className="mt-3 mt-md-5">
                        <Col lg={6} className="mb-5 mb-lg-0">
                            <div className="about-store">
                                <h4>{t("OUR WORKSHOP")}</h4>
                                <p>{t("Our workshop combines 3D printers for multi-colour and multi-material prints, a laser engraver, and tools for sanding, painting and assembly.")}</p>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="about-store">
                                <h4>{t("GET IN TOUCH")}</h4>
                                <p>
                                    {t("We are based in Vaterstetten near Munich. Pickup can be arranged, and we usually reply within 24 hours on working days. Visit our")}{" "}
                                    <Link href="/contact">{t("contact page")}</Link> {t("to tell us about your idea.")}
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
        </Layout>
    );
};

export default AboutPage;
