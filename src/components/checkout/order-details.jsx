import {useSelector} from "react-redux";
import Radio from "@components/ui/radio";
import Button from "@components/ui/button";
import {getCartProductTotalPrice, getCartTotalPrice} from "@utils/product";
import {
    OrderShipping,
    DetailsOrdered,
    PaymentMethods,
    OrderDetailsTop,
    OrderShippingItem,
    PaymentMethodItem,
    OrderDetailsMiddle,
    OrderDetailsTopItem,
    OrderDetailsMiddleItem,
} from "@components/checkout/order-details.style";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";

const OrderDetails = () => {
    const cart = useSelector(state => state.shoppingCart);
    const locale = useLocale();
    const t = useTranslate();

    return (
        <DetailsOrdered>
            <OrderDetailsTop>
                <OrderDetailsTopItem>{t("Product")}</OrderDetailsTopItem>
                <OrderDetailsTopItem>{t("Subtotal")}</OrderDetailsTopItem>
            </OrderDetailsTop>

            <OrderDetailsMiddle>
                {cart.length > 0 ? (
                    cart.map(product => (
                        <OrderDetailsMiddleItem key={product.cartId}>
                            <div>
                                <span>{`${product?.title || product?.name} x ${product?.quantity}`}</span>
                                {product.customization && (
                                    <small style={{display: "block", marginTop: 5}}>
                                        {t("Item / material:")} {product.customization.itemMaterial}
                                        <br/>
                                        {t("Engraving instructions:")} {product.customization.instructions}
                                        {product.customization.measurements && (
                                            <>
                                                <br/>
                                                {t("Measurements:")} {product.customization.measurements}
                                            </>
                                        )}
                                    </small>
                                )}
                            </div>
                            <span>{formatPrice(getCartProductTotalPrice(cart, product), locale)}</span>
                        </OrderDetailsMiddleItem>
                    ))
                ):(
                    <h4>{t("No products on Cart!")}</h4>
                )}
            </OrderDetailsMiddle>

            <OrderShipping>
                <OrderShippingItem>{t("Shipping Charge")}</OrderShippingItem>
                <OrderShippingItem>{t("Shipping quoted separately")}</OrderShippingItem>
            </OrderShipping>

            <OrderShipping total={true} >
                <OrderShippingItem>{t("Total")}</OrderShippingItem>
                <OrderShippingItem>
                    {formatPrice(getCartTotalPrice(cart), locale)}
                </OrderShippingItem>
            </OrderShipping>

            <PaymentMethods>
                <PaymentMethodItem>
                    <Radio
                        name="payment"
                        id="dbt"
                        label={t("Direct Bank Transfer")}
                    />
                </PaymentMethodItem>

                <PaymentMethodItem>
                    <Radio
                        name="payment"
                        id="cp"
                        label={t("Check Payments")}
                    />
                </PaymentMethodItem>

                <PaymentMethodItem>
                    <Radio
                        name="payment"
                        id="cod"
                        label={t("Cash on Delivery")}
                    />
                </PaymentMethodItem>
            </PaymentMethods>

            <Button
                tag="button"
                bg="primary"
                color="white"
                hvrBg="secondary"
                className="w-100 mt-4"
            >
                {t("PLACE ORDER")}
            </Button>
        </DetailsOrdered>
    );
};

export default OrderDetails;
