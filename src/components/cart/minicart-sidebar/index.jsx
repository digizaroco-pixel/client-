import PropTypes from 'prop-types';
import {useSelector} from "react-redux";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";
import EmptyProduct from "@components/ui/empty";
import OffCanvas from "@components/ui/offCanvas";
import {getCartTotalPrice} from "@utils/product";
import PerfectScrollbar from "react-perfect-scrollbar";
import MiniCartProduct from "@components/cart/minicart-sidebar/single-item";
import {OffCanvasCloseBtn, OffCanvasHead, OffCanvasTitle} from "@components/ui/offCanvas/style";
import {MiniCartList, MiniCartFooter, BtnCheckout, TotalPrice} from "@components/cart/minicart-sidebar/style";

const MiniCartSidebar = ({isOpen, onHandler}) => {
    const locale = useLocale();
    const t = useTranslate();
    const shoppingCart = useSelector(state => state.shoppingCart);
    const cartTotalPrice = getCartTotalPrice(shoppingCart);

    return (
        <OffCanvas open={isOpen} onHandler={onHandler}>
            <OffCanvasHead>
                <OffCanvasTitle>{t("Cart")}</OffCanvasTitle>
                <OffCanvasCloseBtn onClick={() => onHandler()}>x</OffCanvasCloseBtn>
            </OffCanvasHead>

            <MiniCartList>
                {shoppingCart.length > 0 ? (
                    <PerfectScrollbar>
                        {shoppingCart?.map(product => (
                            <MiniCartProduct product={product} key={product?.cartId}/>
                        ))}
                    </PerfectScrollbar>
                ) : (
                    <EmptyProduct/>
                )}
            </MiniCartList>

            <MiniCartFooter>
                <BtnCheckout
                    tag="a"
                    bg="primary"
                    color="white"
                    hvrColor="white"
                    href="/cart"
                    hvrBg="secondary"
                    fontWeight="subHeading"
                >
                    {t("View Cart")}
                    <TotalPrice>
                        {formatPrice(cartTotalPrice, locale)}
                    </TotalPrice>
                </BtnCheckout>
            </MiniCartFooter>
        </OffCanvas>
    );
};

MiniCartSidebar.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onHandler: PropTypes.func.isRequired
};


export default MiniCartSidebar;