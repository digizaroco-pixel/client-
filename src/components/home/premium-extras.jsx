import Link from "next/link";
import {useState} from "react";
import {Col, Container, Row} from "@bootstrap";
import {FiArrowRight} from "react-icons/fi";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";
import {Eyebrow, PillButton, SectionHead, TextLink} from "./premium-sections.style";
import {
    BudgetCard,
    BudgetWrap,
    LookbookGrid,
    LookbookWrap,
    LookItem,
    ManifestoWrap,
    OccasionRow,
    OccasionTile,
    OccasionWrap,
    OptionChip,
    PersonalisePanel,
    PersonaliseForm,
    PersonaliseWrap,
    PreviewStage
} from "./premium-extras.style";

const getPrice = (product) => Number(product?.variants?.edges?.[0]?.node?.priceV2?.amount || 0);
const getImage = (product) => product?.images?.edges?.[0]?.node?.originalSrc;
const findProduct = (products, handle) => products?.find(({node}) => node?.handle === handle)?.node;

/* ---------- Manifesto ---------- */

export const HomeManifesto = () => {
    const t = useTranslate();

    return (
        <ManifestoWrap>
            <Container>
                <span className="mark" aria-hidden="true">“</span>
                <blockquote>
                    {t("Things you imagine should be possible to")} <em>{t("hold in your hands.")}</em>
                </blockquote>
                <span className="sign">{t("FormWerk 3D · Vaterstetten")}</span>
            </Container>
        </ManifestoWrap>
    );
};

/* ---------- Personalise (live preview) ---------- */

const materialOptions = [
    {id: "wood", label: "Wood", swatch: "linear-gradient(135deg, #c99a63, #9a6534)", href: "/product/woodsign"},
    {id: "slate", label: "Slate", swatch: "linear-gradient(135deg, #4b4f55, #26282c)", href: "/product/slate-coaster"},
    {id: "glass", label: "Glass", swatch: "linear-gradient(135deg, #e4f0f2, #9fbcc2)", href: "/product/glass"},
];

const MAX_LENGTH = 24;

export const HomePersonalise = () => {
    const t = useTranslate();
    const [text, setText] = useState("Anna & Max");
    const [material, setMaterial] = useState("wood");
    const active = materialOptions.find((option) => option.id === material);
    const shown = text.trim() || t("Your text");
    const size = shown.length > 16 ? 34 : shown.length > 10 ? 44 : 56;

    return (
        <PersonaliseWrap>
            <Container>
                <PersonalisePanel>
                    <PreviewStage $material={material} $size={size}>
                        <span className="label">{t("Live preview")}</span>
                        <div className="plaque">
                            <span className="engraving">{shown}</span>
                            <span className="ornament" aria-hidden="true"/>
                            <span className="engraving engraving-sub">{t("Laser engraved")}</span>
                        </div>
                    </PreviewStage>

                    <PersonaliseForm>
                        <Eyebrow $light>{t("Make it yours")}</Eyebrow>
                        <h2>{t("See your words")} <em>{t("engraved")}</em></h2>
                        <p>{t("Type a name, a date or a short message and pick a material. We engrave it exactly as you imagine—on wood, slate or glass.")}</p>

                        <label htmlFor="engraving-text">{t("Your text")}</label>
                        <div className="field">
                            <input
                                id="engraving-text"
                                type="text"
                                value={text}
                                maxLength={MAX_LENGTH}
                                onChange={(event) => setText(event.target.value)}
                                placeholder={t("Your text")}
                            />
                            <span className="count">{text.length}/{MAX_LENGTH}</span>
                        </div>

                        <label>{t("Material")}</label>
                        <div className="options" role="radiogroup" aria-label={t("Material")}>
                            {materialOptions.map((option) => (
                                <OptionChip
                                    key={option.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={material === option.id}
                                    $active={material === option.id}
                                    $swatch={option.swatch}
                                    onClick={() => setMaterial(option.id)}
                                >
                                    <span className="swatch"/>
                                    {t(option.label)}
                                </OptionChip>
                            ))}
                        </div>

                        <div className="actions">
                            <Link href={active.href} passHref>
                                <PillButton>{t("Order this engraving")} <FiArrowRight/></PillButton>
                            </Link>
                            <Link href="/product/ownitem" passHref>
                                <PillButton variant="ghost">{t("Engrave your own item")}</PillButton>
                            </Link>
                        </div>
                    </PersonaliseForm>
                </PersonalisePanel>
            </Container>
        </PersonaliseWrap>
    );
};

/* ---------- Gifts by budget ---------- */

const budgets = [
    {label: "Under €10", test: (price) => price < 10},
    {label: "€10 – €25", test: (price) => price >= 10 && price <= 25},
    {label: "Over €25", test: (price) => price > 25},
];

export const HomeBudget = ({products = []}) => {
    const t = useTranslate();
    const locale = useLocale();
    const items = products.map(({node}) => node).filter(Boolean);

    return (
        <BudgetWrap>
            <Container>
                <SectionHead>
                    <div>
                        <Eyebrow>{t("Gift guide")}</Eyebrow>
                        <h2>{t("A thoughtful gift for")} <em>{t("every budget")}</em></h2>
                    </div>
                    <div>
                        <p className="mb-4">{t("Every piece is made to order and can be personalised—whatever you want to spend.")}</p>
                        <Link href="/collection/gifts" passHref>
                            <TextLink>{t("All gifts")} <FiArrowRight/></TextLink>
                        </Link>
                    </div>
                </SectionHead>

                <Row>
                    {budgets.map(({label, test}) => {
                        const matching = items.filter((product) => test(getPrice(product)));
                        const featured = [...matching]
                            .sort((a, b) => Number(Boolean(getImage(b))) - Number(Boolean(getImage(a))))
                            .slice(0, 4);

                        return (
                            <Col lg={4} key={label} className="mb-4 mb-lg-0">
                                <BudgetCard>
                                    <div className="head">
                                        <span className="range">{t(label)}</span>
                                        <span className="count">{matching.length} {t(matching.length === 1 ? "piece" : "pieces")}</span>
                                    </div>
                                    <ul>
                                        {featured.map((product) => (
                                            <li key={product.handle}>
                                                <Link href={`/product/${product.handle}`} passHref>
                                                    <a>
                                                        {getImage(product) ? (
                                                            <img src={getImage(product)} alt={product.title} loading="lazy"/>
                                                        ) : (
                                                            <span className="emoji" aria-hidden="true">{product.emoji || "🎁"}</span>
                                                        )}
                                                        <span className="name">{product.title}</span>
                                                        <span className="price">{formatPrice(getPrice(product), locale)}</span>
                                                    </a>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </BudgetCard>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </BudgetWrap>
    );
};

/* ---------- Occasions ---------- */

const occasions = [
    {handle: "wedding", title: "Weddings", image: "/images/products/woodsign-1.jpg"},
    {handle: "seasonal", title: "Seasonal", image: "/images/products/pumpkin.jpg"},
    {handle: "regional", title: "Regional Gifts", image: "/images/products/bayern-coaster.jpg"},
    {handle: "kids", title: "Kids", image: "/images/products/crate.jpg"},
    {handle: "students", title: "Students", image: "/images/products/bookmark-2.jpg"},
    {handle: "garden", title: "Garden", image: "/images/products/planter.jpg"},
];

export const HomeOccasions = ({products = []}) => {
    const t = useTranslate();
    const countFor = (handle) => products.filter(({node}) => (
        node?.collections?.edges?.some(({node: collection}) => collection?.handle === handle)
    )).length;

    return (
        <OccasionWrap>
            <Container>
                <SectionHead>
                    <div>
                        <Eyebrow>{t("Shop by occasion")}</Eyebrow>
                        <h2>{t("Made for the")} <em>{t("moments that matter")}</em></h2>
                    </div>
                    <p>{t("From wedding tables to Halloween shelves—find the right piece for the moment.")}</p>
                </SectionHead>

                <OccasionRow>
                    {occasions.map(({handle, title, image}) => {
                        const count = countFor(handle);

                        return (
                            <Link key={handle} href={`/collection/${handle}`} passHref>
                                <OccasionTile>
                                    <div className="img">
                                        <img src={image} alt={t(title)} loading="lazy"/>
                                    </div>
                                    <h3>{t(title)}</h3>
                                    {count > 0 && <span>{count} {t(count === 1 ? "piece" : "pieces")}</span>}
                                </OccasionTile>
                            </Link>
                        );
                    })}
                </OccasionRow>
            </Container>
        </OccasionWrap>
    );
};

/* ---------- Lookbook ---------- */

const looks = [
    {handle: "lamp-pattern", image: "/images/products/lamp-pattern.jpg"},
    {handle: "glass", image: "/images/products/glass.jpg"},
    {handle: "keychain", image: "/images/products/keychain-3.jpg"},
    {handle: "trophy", image: "/images/products/trophy-3.jpg"},
    {handle: "reaper", image: "/images/products/reaper.jpg"},
    {handle: "ownitem", image: "/images/products/ownitem-4.jpg"},
    {handle: "woodsign", image: "/images/products/woodsign-3.jpg"},
    {handle: "fidget", image: "/images/products/fidget-1.jpg"},
];

export const HomeLookbook = ({products = []}) => {
    const t = useTranslate();
    const locale = useLocale();

    return (
        <LookbookWrap>
            <Container>
                <SectionHead $light>
                    <div>
                        <Eyebrow $light>{t("Lookbook")}</Eyebrow>
                        <h2>{t("Fresh from")} <em>{t("the workshop")}</em></h2>
                    </div>
                    <div>
                        <p className="mb-4">{t("A glimpse of the pieces we have made recently—each one printed or engraved in Vaterstetten.")}</p>
                        <Link href="/shop" passHref>
                            <TextLink $light>{t("Browse all products")} <FiArrowRight/></TextLink>
                        </Link>
                    </div>
                </SectionHead>

                <LookbookGrid>
                    {looks.map(({handle, image}) => {
                        const product = findProduct(products, handle);

                        return (
                            <Link key={image} href={`/product/${handle}`} passHref>
                                <LookItem>
                                    <img src={image} alt={product?.title || ""} loading="lazy"/>
                                    {product && (
                                        <span className="caption">
                                            {product.title}
                                            <strong>{formatPrice(getPrice(product), locale)}</strong>
                                        </span>
                                    )}
                                </LookItem>
                            </Link>
                        );
                    })}
                </LookbookGrid>
            </Container>
        </LookbookWrap>
    );
};
