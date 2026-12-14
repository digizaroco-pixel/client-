import {useSelector} from "react-redux";
import {Container, Thead, Tbody, Tr} from "@bootstrap";
import WishlistItem from "@components/wishlist/wishlist-product";
import {CartProductsList, CartListTable, TableResponsive, TableHeading} from "@components/cart/listing/style";
import {useTranslate} from "@utils/i18n";

const WishlistProducts = (props) => {
    const wishlist = useSelector(state => state.wishlist);
    const t = useTranslate();

    return (
        <CartProductsList {...props}>
            <Container>
                <TableResponsive responsive={true}>
                    <CartListTable>
                        <Thead>
                            <Tr>
                                <TableHeading>{t("Image")}</TableHeading>
                                <TableHeading>{t("Product Name")}</TableHeading>
                                <TableHeading>{t("Until Price")}</TableHeading>
                                <TableHeading>{t("Add to Cart")}</TableHeading>
                                <TableHeading>{t("Action")}</TableHeading>
                            </Tr>
                        </Thead>
                        <Tbody>
                            {wishlist.map(product => (
                                <WishlistItem product={product} key={product?.id}/>
                            ))}
                        </Tbody>
                    </CartListTable>
                </TableResponsive>
            </Container>
        </CartProductsList>
    );
};

export default WishlistProducts;
