import Link from "next/link";
import { useSelector } from "react-redux";
import { formatDate } from "@utils/method";
import { AiOutlineEye } from "react-icons/ai";
import { Td, Tr, Th, Thead, Tbody, Table } from "@bootstrap";
import { TableResponsive } from "@components/cart/listing/style";
import { OrdersTable } from "@components/account/orders/order.style";
import { ButtonView, EmptyStatus } from "@components/account/account.style";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";

const OrdersList = () => {
  const locale = useLocale();
  const t = useTranslate();
  const customer = useSelector((state) => state.customer);
  const orders = customer?.orders?.edges;

  return orders.length > 0 ? (
    <OrdersTable>
      <TableResponsive responsive={true}>
        <Table bordered>
          <Thead>
            <Tr>
              <Th>{t("Order No")}</Th>
              <Th>{t("Order Date")}</Th>
              <Th>{t("Order Status")}</Th>
              <Th>{t("Payment Status")}</Th>
              <Th>{t("Total")}</Th>
              <Th>{t("Action")}</Th>
            </Tr>
          </Thead>

          <Tbody>
            {orders?.map(({ node: order }) => (
              <Tr key={order?.id}>
                <Td>{order?.name}</Td>
                <Td>{formatDate(order?.processedAt)}</Td>
                <Td>{order?.fulfillmentStatus}</Td>
                <Td>{order?.financialStatus}</Td>
                <Td>{formatPrice(order?.totalPriceV2?.amount, locale)}</Td>
                <Td>
                  <Link href={`/order/${order?.orderNumber}`} passHref>
                    <ButtonView>
                      <AiOutlineEye />
                    </ButtonView>
                  </Link>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableResponsive>
    </OrdersTable>
  ) : (
    <EmptyStatus>{t("You have no order!")}</EmptyStatus>
  );
};

export default OrdersList;
