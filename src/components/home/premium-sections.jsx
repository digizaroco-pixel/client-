import Link from "next/link";
import {useState} from "react";
import {Col, Container, Row} from "@bootstrap";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiClock,
    FiLayers,
    FiMapPin,
    FiMessageCircle,
    FiPenTool,
    FiShield,
    FiTool,
    FiZap
} from "react-icons/fi";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";
import {
    AudienceCard,
    AudienceWrap,
    BentoGrid,
    BentoTile,
    CollectionsWrap,
    Eyebrow,
    FactGrid,
    FaqIntro,
    FaqItem,
    FaqWrap,
    FinalCta,
    HeroContent,
    HeroTrust,
    HeroVisual,
    HeroWrap,
    MarqueeWrap,
    PillButton,
    SectionHead,
    ServiceCard,
    ServiceGrid,
    ServicesWrap,
    SpotlightContent,
    SpotlightMedia,
    SpotlightWrap,
    TextLink,
    WorkshopContent,
    WorkshopMosaic,
    WorkshopWrap
} from "./premium-sections.style";

/* ---------- Hero ---------- */

export const HomeHero = () => {
    const t = useTranslate();

    return (
        <HeroWrap>
            <Container>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <HeroContent>
                            <Eyebrow $light>{t("3D printing · Laser engraving · Bavaria")}</Eyebrow>
                            <h1>
                                {t("Your idea,")} <em>{t("crafted")}</em> {t("into something you can hold.")}
                            </h1>
                            <p>
                                {t("Lamps, personalised gifts, trophies and spare parts—designed with you and made to order in our workshop in Vaterstetten near Munich.")}
                            </p>
                            <div className="hero-actions">
                                <Link href="/shop" passHref>
                                    <PillButton>{t("Explore the collection")} <FiArrowRight/></PillButton>
                                </Link>
                                <Link href="/contact" passHref>
                                    <PillButton variant="ghost">{t("Start a custom project")}</PillButton>
                                </Link>
                            </div>
                            <HeroTrust>
                                <li><FiShield/>{t("Fixed price before production")}</li>
                                <li><FiClock/>{t("Reply within 24 h on working days")}</li>
                                <li><FiMapPin/>{t("Pickup in Vaterstetten")}</li>
                            </HeroTrust>
                        </HeroContent>
                    </Col>
                    <Col lg={6}>
                        <HeroVisual>
                            <div className="hero-main">
                                <img src="/images/products/lamp-pattern.jpg" alt={t("Asanoha pattern lamp made with 3D printing")}/>
                            </div>
                            <div className="hero-badge">
                                <strong>100%</strong>
                                <small>{t("Made in Bavaria")}</small>
                            </div>
                            <div className="hero-card">
                                <img src="/images/products/woodsign-1.jpg" alt={t("Engraved wooden sign")}/>
                                <span>{t("Laser-engraved, made personal")}</span>
                            </div>
                        </HeroVisual>
                    </Col>
                </Row>
            </Container>
        </HeroWrap>
    );
};

/* ---------- Marquee ---------- */

const marqueeItems = [
    "3D Printing",
    "Laser Engraving",
    "3D Design",
    "Personalised Gifts",
    "Lamps & Lighting",
    "Clubs & Awards",
    "Spare Parts",
    "Small Series",
];

export const HomeMarquee = () => {
    const t = useTranslate();
    const items = [...marqueeItems, ...marqueeItems];

    return (
        <MarqueeWrap aria-hidden="true">
            <div className="track">
                {items.map((item, index) => (
                    <span key={`${item}-${index}`}>{t(item)}</span>
                ))}
            </div>
        </MarqueeWrap>
    );
};

/* ---------- Collections ---------- */

const collections = [
    {
        handle: "lamps",
        title: "Lamps & Lighting",
        content: "Patterned lamps that fill a room with warm light.",
        image: "/images/products/lamp-pattern-gold.jpg",
    },
    {
        handle: "gifts",
        title: "Gifts",
        content: "Personal keepsakes for every occasion.",
        image: "/images/collections/gifts.jpg",
    },
    {
        handle: "laser",
        title: "Laser Engraving",
        content: "Wood, glass and slate, made personal.",
        image: "/images/products/woodsign-2.jpg",
    },
    {
        handle: "club",
        title: "Clubs & Awards",
        content: "Trophies, tokens and coasters for your team.",
        image: "/images/products/trophy-1.jpg",
    },
    {
        handle: "home",
        title: "Home & Living",
        content: "Planters, racks, organisers and more.",
        image: "/images/products/planter.jpg",
    },
];

export const HomeCollections = () => {
    const t = useTranslate();

    return (
        <CollectionsWrap>
            <Container>
                <SectionHead>
                    <div>
                        <Eyebrow>{t("Collections")}</Eyebrow>
                        <h2>{t("Discover by category")}</h2>
                    </div>
                    <div>
                        <p className="mb-4">{t("From personalised gifts to home pieces and laser engraving.")}</p>
                        <Link href="/shop" passHref>
                            <TextLink>{t("Browse all products")} <FiArrowRight/></TextLink>
                        </Link>
                    </div>
                </SectionHead>

                <BentoGrid>
                    {collections.map((collection, index) => (
                        <Link key={collection.handle} href={`/collection/${collection.handle}`} passHref>
                            <BentoTile>
                                <img src={collection.image} alt={t(collection.title)} loading="lazy"/>
                                <span className="tile-index">0{index + 1}</span>
                                <span className="tile-arrow"><FiArrowRight/></span>
                                <div>
                                    <h3>{t(collection.title)}</h3>
                                    <p>{t(collection.content)}</p>
                                </div>
                            </BentoTile>
                        </Link>
                    ))}
                </BentoGrid>
            </Container>
        </CollectionsWrap>
    );
};

/* ---------- Spotlight ---------- */

export const HomeSpotlight = ({products}) => {
    const t = useTranslate();
    const locale = useLocale();
    const lamp = products?.find(({node}) => node?.handle === "lamp-pattern")?.node;
    const price = lamp?.variants?.edges?.[0]?.node?.priceV2?.amount;

    return (
        <SpotlightWrap>
            <Container>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <SpotlightMedia>
                            <div className="main">
                                <img src="/images/products/lamp-pattern-gold.jpg" alt={t("Asanoha pattern lamp made with 3D printing")} loading="lazy"/>
                            </div>
                            <div className="thumb">
                                <img src="/images/products/lamp-pattern.jpg" alt={t("The lamp switched on")} loading="lazy"/>
                            </div>
                        </SpotlightMedia>
                    </Col>
                    <Col lg={6}>
                        <SpotlightContent>
                            <Eyebrow>{t("Workshop favourite")}</Eyebrow>
                            <h2>{lamp?.title || t("Asanoha pattern lamp")}</h2>
                            <p className="lead">
                                {t("A Japanese hemp-leaf pattern, printed layer by layer, that casts a warm, star-shaped glow across the room.")}
                            </p>
                            {price && (
                                <div className="price">
                                    <strong>{formatPrice(price, locale)}</strong>
                                    <span>{t("Starting price · three sizes")}</span>
                                </div>
                            )}
                            <ul>
                                <li><FiCheck/>{t("LED and cable included")}</li>
                                <li><FiCheck/>{t("Printed in your colours")}</li>
                                <li><FiCheck/>{t("20, 25 or 30 cm tall")}</li>
                                <li><FiCheck/>{t("Made to order in Bavaria")}</li>
                            </ul>
                            <div className="actions">
                                <Link href="/product/lamp-pattern" passHref>
                                    <PillButton variant="dark">{t("View the lamp")} <FiArrowRight/></PillButton>
                                </Link>
                                <Link href="/collection/lamps" passHref>
                                    <TextLink>{t("All lamps")} <FiArrowRight/></TextLink>
                                </Link>
                            </div>
                        </SpotlightContent>
                    </Col>
                </Row>
            </Container>
        </SpotlightWrap>
    );
};

/* ---------- Services ---------- */

const services = [
    {
        Icon: FiLayers,
        title: "3D Printing",
        content: "Multi-colour and multi-material prints, from one-off pieces to small series.",
        href: "/collection/home",
    },
    {
        Icon: FiZap,
        title: "Laser Engraving",
        content: "Names, logos and motifs engraved precisely on wood, glass and slate.",
        href: "/collection/laser",
    },
    {
        Icon: FiPenTool,
        title: "3D Design",
        content: "No file yet? We turn your sketch or idea into a printable design.",
        href: "/contact",
    },
    {
        Icon: FiTool,
        title: "Spare Parts",
        content: "Broken clip, missing knob? We recreate replacement parts that fit.",
        href: "/product/sparepart",
    },
];

export const HomeServices = () => {
    const t = useTranslate();

    return (
        <ServicesWrap>
            <Container>
                <SectionHead $light>
                    <div>
                        <Eyebrow $light>{t("What we do")}</Eyebrow>
                        <h2>{t("One workshop,")} <em>{t("four crafts.")}</em></h2>
                    </div>
                    <p>{t("We bring 3D printing, laser engraving and 3D design together under one roof—so your idea goes from sketch to finished piece in one place.")}</p>
                </SectionHead>

                <ServiceGrid>
                    {services.map(({Icon, title, content, href}, index) => (
                        <Link key={title} href={href} passHref>
                            <ServiceCard>
                                <span className="num">0{index + 1}</span>
                                <span className="icon"><Icon/></span>
                                <h3>{t(title)}</h3>
                                <p>{t(content)}</p>
                                <span className="more">{t("Learn more")} <FiArrowUpRight/></span>
                            </ServiceCard>
                        </Link>
                    ))}
                </ServiceGrid>
            </Container>
        </ServicesWrap>
    );
};

/* ---------- Audiences ---------- */

const audiences = [
    {
        title: "Families & friends",
        content: "Keychains, name puzzles and gifts with a personal touch.",
        image: "/images/products/keychain-2.jpg",
        href: "/collection/gifts",
    },
    {
        title: "Students",
        content: "Desk organisers, phone stands and clever little helpers.",
        image: "/images/products/bookmark-1.jpg",
        href: "/collection/students",
    },
    {
        title: "Clubs & schools",
        content: "Trophies, event tokens and logo coasters for your team.",
        image: "/images/products/trophy-2.jpg",
        href: "/collection/club",
    },
    {
        title: "Businesses",
        content: "Branded coasters, signs and engraved gifts for clients.",
        image: "/images/products/slate-coaster.jpg",
        href: "/collection/business",
    },
];

export const HomeAudiences = () => {
    const t = useTranslate();

    return (
        <AudienceWrap>
            <Container>
                <SectionHead>
                    <div>
                        <Eyebrow>{t("Made for")}</Eyebrow>
                        <h2>{t("Pieces for every")} <em>{t("occasion")}</em></h2>
                    </div>
                    <p>{t("Today, we bring 3D printing, laser engraving and 3D design together in one workshop, serving families, students, clubs, schools and businesses.")}</p>
                </SectionHead>
                <Row>
                    {audiences.map(({title, content, image, href}) => (
                        <Col sm={6} lg={3} key={title} className="mb-4 mb-lg-0">
                            <Link href={href} passHref>
                                <AudienceCard>
                                    <div className="media">
                                        <img src={image} alt={t(title)} loading="lazy"/>
                                    </div>
                                    <div className="body">
                                        <h3>{t(title)}</h3>
                                        <p>{t(content)}</p>
                                    </div>
                                </AudienceCard>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Container>
        </AudienceWrap>
    );
};

/* ---------- Workshop ---------- */

export const HomeWorkshop = () => {
    const t = useTranslate();
    const locale = useLocale();

    return (
        <WorkshopWrap>
            <Container>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <WorkshopMosaic>
                            <div className="tall"><img src="/images/products/lamp-stand.jpg" alt={t("Gold stand table lamp")} loading="lazy"/></div>
                            <div><img src="/images/products/glass.jpg" alt={t("Laser engraved drinking glass")} loading="lazy"/></div>
                            <div><img src="/images/products/ownitem-2.jpg" alt={t("Engraving on your own item")} loading="lazy"/></div>
                        </WorkshopMosaic>
                    </Col>
                    <Col lg={6}>
                        <WorkshopContent>
                            <Eyebrow>{t("Our workshop")}</Eyebrow>
                            <h2>{t("A small workshop with")} <em>{t("big ideas")}</em></h2>
                            <p>{t("Personal service, local production and honest advice matter to us. We discuss your idea with you and provide a fixed-price quote before work begins—nothing is printed until you approve it.")}</p>
                            <FactGrid>
                                <div>
                                    <strong>1+</strong>
                                    <span>{t("From one-off pieces to small series")}</span>
                                </div>
                                <div>
                                    <strong>24 h</strong>
                                    <span>{t("Usual reply time on working days")}</span>
                                </div>
                                <div>
                                    <strong>{formatPrice(3, locale).replace(/[,.]00/, "")}</strong>
                                    <span>{t("Personalised pieces starting from")}</span>
                                </div>
                                <div>
                                    <strong>100%</strong>
                                    <span>{t("Made locally in Vaterstetten near Munich")}</span>
                                </div>
                            </FactGrid>
                            <div className="mt-5">
                                <Link href="/about" passHref>
                                    <TextLink>{t("Our story")} <FiArrowRight/></TextLink>
                                </Link>
                            </div>
                        </WorkshopContent>
                    </Col>
                </Row>
            </Container>
        </WorkshopWrap>
    );
};

/* ---------- FAQ ---------- */

const faqs = [
    {
        q: "Can I order just a single piece?",
        a: "Yes. We make pieces to order, from one-off gifts to small series—no minimum quantity.",
    },
    {
        q: "How does pricing work for custom projects?",
        a: "We discuss your idea with you and provide a fixed-price quote before work begins. Nothing is printed until you approve it.",
    },
    {
        q: "Can you engrave something I already own?",
        a: "Yes. Bring us your own item made of wood, glass or slate and we will engrave a name, message or motif on it.",
    },
    {
        q: "Can I pick up my order?",
        a: "Yes, pickup can be arranged at our workshop in Vaterstetten near Munich.",
    },
    {
        q: "How quickly will I hear back?",
        a: "We usually reply within 24 hours on working days.",
    },
    {
        q: "Can you make a replacement part?",
        a: "Often, yes. Send us a photo or the broken part and we will check whether we can recreate it with 3D printing.",
    },
];

export const HomeFaq = () => {
    const t = useTranslate();
    const [open, setOpen] = useState(0);

    return (
        <FaqWrap>
            <Container>
                <Row>
                    <Col lg={5}>
                        <FaqIntro>
                            <Eyebrow>{t("Good to know")}</Eyebrow>
                            <h2>{t("Questions, answered")}</h2>
                            <p>{t("Anything else on your mind? Tell us about your idea and we will get back to you personally.")}</p>
                            <Link href="/contact" passHref>
                                <PillButton variant="dark"><FiMessageCircle/> {t("Ask a question")}</PillButton>
                            </Link>
                        </FaqIntro>
                    </Col>
                    <Col lg={7}>
                        {faqs.map(({q, a}, index) => (
                            <FaqItem key={q} $open={open === index}>
                                <button
                                    type="button"
                                    aria-expanded={open === index}
                                    onClick={() => setOpen(open === index ? -1 : index)}
                                >
                                    {t(q)}
                                    <span className="sign" aria-hidden="true"/>
                                </button>
                                <div className="answer">
                                    <div><p>{t(a)}</p></div>
                                </div>
                            </FaqItem>
                        ))}
                    </Col>
                </Row>
            </Container>
        </FaqWrap>
    );
};

/* ---------- Final CTA ---------- */

export const HomeFinalCta = () => {
    const t = useTranslate();

    return (
        <FinalCta>
            <Container>
                <div className="cta-box">
                    <img src="/images/products/lamp-pattern.jpg" alt="" aria-hidden="true"/>
                    <Eyebrow $light>{t("Have a project in mind?")}</Eyebrow>
                    <h2>{t("Let's make")} <em>{t("something")}</em> {t("worth keeping.")}</h2>
                    <p>{t("Tell us what you are looking for—we will help you plan it.")}</p>
                    <div className="actions">
                        <Link href="/contact" passHref>
                            <PillButton>{t("Discuss your project")} <FiArrowRight/></PillButton>
                        </Link>
                        <Link href="/shop" passHref>
                            <PillButton variant="ghost">{t("Shop ready-made pieces")}</PillButton>
                        </Link>
                    </div>
                </div>
            </Container>
        </FinalCta>
    );
};
