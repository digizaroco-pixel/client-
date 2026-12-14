import {useProduct} from "@hooks";
import PropTypes from 'prop-types';
import cogoToast from "cogo-toast";
import {useDispatch} from "react-redux";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";
import {useState, useEffect} from "react";
import Select from "@components/ui/select";
import Input, {TextArea} from "@components/ui/input";
import Button from "@components/ui/button";
import {excerpt, toCapitalize} from "@utils/method";
import {
    IoLogoTwitter,
    IoLogoLinkedin,
    IoLogoFacebook,
    IoIosHeartEmpty,
    IoIosGitCompare
} from "react-icons/io";
import {
    ProductSKU,
    ContentWrap,
    ProductName,
    ProductPrices,
    ProductRatings,
    ProductSwatches,
    ProductSwatchItem,
    ProductSocialShare,
    ProductActionButton,
    ProductCustomizationFields,
    QuantityIncDecButton
} from "@components/product/details/details.style";
import {CgMathMinus, CgMathPlus} from "react-icons/cg";
import Ratings from "@components/product/details/rating";
import {addToCartAction} from "@global/actions/cartAction";

const ProductDetailsContent = ({product, ...props}) => {
    const t = useTranslate();
    const locale = useLocale();
    let {title, description, variants, options = []} = product;
    const isOwnItem = product.handle === "ownitem";
    variants = variants?.edges;
    const dispatch = useDispatch();
    const shortDesc = excerpt(description, 40);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [itemMaterial, setItemMaterial] = useState("");
    const [engravingInstructions, setEngravingInstructions] = useState("");
    const [measurements, setMeasurements] = useState("");
    const [showCustomizationErrors, setShowCustomizationErrors] = useState(false);

    const {
        sku,
        stock,
        price,
        isStock,
        quantity,
        variations,
        isDiscounted,
        isInWishlist,
        compareAtPrice,
        isInCompareList,
        onVariantHandler,
        onCompareHandler,
        onWishlistHandler,
        onIncrementQuantity,
        cartProductQuantity,
        onDecrementQuantity
    } = useProduct(product);

    const onAddToCartHandler = (rest) => {
        let cartProduct = rest;
        if (isOwnItem) {
            if (!itemMaterial.trim() || !engravingInstructions.trim()) {
                setShowCustomizationErrors(true);
                return;
            }

            cartProduct = {
                ...rest,
                customization: {
                    itemMaterial: itemMaterial.trim(),
                    instructions: engravingInstructions.trim(),
                    measurements: measurements.trim(),
                },
            };
        }

        dispatch(addToCartAction(cartProduct));
        cogoToast.success(
            `${rest?.title} ${t("is added to cart.")}`, {
                position: "top-right",
                heading: t("Successfully Add!"),
                hideAfter: 3
            }
        );
    }

    useEffect(() => {
        if (variants && variants?.length) {
            options.forEach(option => {
                setSelectedOptions((prevValue) => {
                    return {
                        ...prevValue,
                        [option?.name]: {
                            value: option?.values[0],
                            label: toCapitalize(option?.values[0])
                        }
                    }
                })
            })
        }
    }, [variants, options]);


    useEffect(() => {
        if (Object.keys(selectedOptions).length >= options.length) {
            onVariantHandler(selectedOptions);
        }
    }, [selectedOptions]);

    return (
        <ContentWrap {...props}>
            <ProductSKU>
                <strong>SKU:</strong> {sku}
            </ProductSKU>
            <ProductSKU>
                <strong>{t("Availability: ")}</strong>
                {isStock ? t("Out of Stock") : `${stock - cartProductQuantity} ${t("in Stock")}`}
            </ProductSKU>
            <ProductName>{title}</ProductName>
            {/*<ProductRatings>*/}
            {/*    <Ratings ratings={ratings}/>*/}
            {/*</ProductRatings>*/}

            <ProductPrices>
                {isDiscounted ? (
                    <>
                        <del className="price old">{formatPrice(compareAtPrice, locale)} </del>
                        <span className="price new">{formatPrice(price, locale)}</span>
                    </>
                ) : (
                    <span className="price new">{formatPrice(price, locale)}</span>
                )}
            </ProductPrices>

            <p>{shortDesc}</p>

            {variants.length > 1 && (
                <ProductSwatches>
                    {variants?.length > 1 && (
                        options?.map(option => (
                            <ProductSwatchItem key={option?.id}>
                                <Select
                                    value={selectedOptions[option?.name]}
                                    name={option?.id}
                                    label={option?.name}
                                    options={option?.values.map(value => {
                                        return {
                                            value,
                                            label: toCapitalize(value)
                                        }
                                    })}
                                    onChange={(event) => {
                                        setSelectedOptions((prevValue) => {
                                            return {
                                                ...prevValue,
                                                [option?.name]: event
                                            }
                                        })
                                    }}
                                />
                            </ProductSwatchItem>
                        ))
                    )}
                </ProductSwatches>
            )}

            {isOwnItem && (
                <ProductCustomizationFields>
                    <div>
                        <Input
                            id="custom-item-material"
                            label={`${t("Item or material")} *`}
                            value={itemMaterial}
                            placeholder={t("Describe the item and its material")}
                            onChange={(event) => setItemMaterial(event.target.value)}
                            aria-invalid={showCustomizationErrors && !itemMaterial.trim()}
                            required
                        />
                    </div>
                    <div>
                        <TextArea
                            id="custom-engraving-instructions"
                            label={`${t("What should be engraved?")} *`}
                            value={engravingInstructions}
                            placeholder={t("Enter the text, name, or design details")}
                            onChange={(event) => setEngravingInstructions(event.target.value)}
                            aria-invalid={showCustomizationErrors && !engravingInstructions.trim()}
                            rows={4}
                            required
                        />
                    </div>
                    <div>
                        <Input
                            id="custom-item-measurements"
                            label={t("Measurements (optional)")}
                            value={measurements}
                            placeholder={t("Example: 10 x 15 cm")}
                            onChange={(event) => setMeasurements(event.target.value)}
                        />
                    </div>
                    {showCustomizationErrors && (!itemMaterial.trim() || !engravingInstructions.trim()) && (
                        <p role="alert">
                            {t("Add the item/material and engraving instructions before adding to cart.")}
                        </p>
                    )}
                </ProductCustomizationFields>
            )}

            <ProductActionButton>
                <div className="quantity-cart-button">
                    <QuantityIncDecButton>
                        <button
                            className="btn btn-decrement"
                            onClick={() => onDecrementQuantity()}
                            style={{pointerEvents: quantity === 1 ? "none" : "visible"}}
                        >
                            <CgMathMinus/>
                        </button>
                        <input type="text" value={quantity} size={stock} readOnly/>
                        <button
                            className="btn btn-increment"
                            onClick={() => onIncrementQuantity()}
                            style={{pointerEvents: quantity === stock ? "none" : "visible"}}
                        >
                            <CgMathPlus/>
                        </button>
                    </QuantityIncDecButton>

                    <Button
                        tag="button"
                        bg="primary"
                        color="white"
                        hvrBg="secondary"
                        className="btn-cart"
                        style={{
                            opacity: isStock ? 0.6 : 1,
                            pointerEvents: isStock ? 'none' : 'visible'
                        }}
                        onClick={() => onAddToCartHandler({
                            ...product,
                            price,
                            quantity,
                            variations
                        })}
                    >
                        {isStock ? t("Out of Stock") : t("Add to Cart")}
                    </Button>
                </div>

                <div className="wishlist-compare-button">
                    <button
                        className="btn btn--wishlist"
                        onClick={() => onWishlistHandler()}
                    >
                        <IoIosHeartEmpty/> {!isInWishlist ? t("Add to wishlist") : t("Remove from wishlist")}
                    </button>
                    <button
                        className="btn btn--compare"
                        onClick={() => onCompareHandler()}
                    >
                        <IoIosGitCompare/> {!isInCompareList ? t("Add to Compare") : t("Remove from compare")}
                    </button>
                </div>
            </ProductActionButton>

            <ProductSocialShare>
                <h4>{t("Share:")}</h4>
                <div className="media">
                    <a href="https://facebook.com" target="_blank" rel="noopener">
                        <IoLogoFacebook/>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener">
                        <IoLogoTwitter/>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener">
                        <IoLogoLinkedin/>
                    </a>
                </div>
            </ProductSocialShare>
        </ContentWrap>
    );
};

ProductDetailsContent.propTypes = {
    product: PropTypes.object.isRequired,
};


export default ProductDetailsContent;
