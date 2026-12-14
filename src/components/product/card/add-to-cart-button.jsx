import Link from "next/link";
import {useProduct} from "@hooks";
import cogoToast from "cogo-toast";
import PropTypes from "prop-types";
import {useDispatch} from "react-redux";
import {IoIosCart} from "react-icons/io";
import {addToCartAction} from "@global/actions/cartAction";
import {AddToCartButton as CartButtonStyle, SelectOptionButton} from "./product.style";
import {useTranslate} from "@utils/i18n";

const AddToCartButton = ({isShowInMobile, product}) => {
    const t = useTranslate();
    const {title, variants, handle} = product;
    const dispatch = useDispatch();
    const {
        price,
        isStock,
        isInCart,
        quantity,
        variations,
    } = useProduct(product);

    const addToCartHandler = (rest) => {
        if (!isInCart) {
            dispatch(addToCartAction(rest));
            cogoToast.success(
                `${rest?.title} ${t("is added to cart.")}`, {
                    position: "top-right",
                    heading: t("Successfully Add!"),
                    hideAfter: 1
                }
            );
        } else {
            cogoToast.warn(
                `${rest?.title} ${t("is already added.")}`, {
                    position: "top-right",
                    heading: t("Already Added!"),
                    hideAfter: 1
                }
            );
        }
    }

    return (
        variants?.edges?.length > 1 ? (
            <Link href={`/product/${handle}`} passHref>
                <SelectOptionButton mobile={isShowInMobile}>
                    <IoIosCart/> {t("Select Options")}
                </SelectOptionButton>
            </Link>
        ) : (
            <CartButtonStyle
                mobile={isShowInMobile}
                disabled={isInCart || isStock}
                onClick={() => addToCartHandler({
                    ...product,
                    price,
                    quantity,
                    variations
                })}
            >
                <IoIosCart/>
                {!isStock && !isInCart ? t("Add to Cart") : !isStock && isInCart ? t("Already Added") : t("Out of Stock")}
            </CartButtonStyle>
        )
    );
};

AddToCartButton.defaultProps = {
    isShowInMobile: false
}

AddToCartButton.propTypes = {
    product: PropTypes.object.isRequired,
    isShowInMobile: PropTypes.bool
};


export default AddToCartButton;
