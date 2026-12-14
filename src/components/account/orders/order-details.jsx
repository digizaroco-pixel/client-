import { Container } from "@bootstrap";
import { formatDate } from "@utils/method";
import { Td, Tr, Th, Thead, Tbody, Table } from "@bootstrap";
import { TableResponsive } from "@components/cart/listing/style";
import { OrdersTable } from "@components/account/orders/order.style";
import {
  OrderDetailsHeader,
  OrderDetailsContent,
  OrderSummaryDelivered,
  OrderDetailsContentItem,
  OrderSummaryDeliveredItem,
} from "./order.style";
import {formatPrice, useLocale, useTranslate} from "@utils/i18n";

const OrderDetails = ({ order, customer }) => {
  const locale = useLocale();
  const t = useTranslate();
  const {
    name,
    lineItems,
    totalTaxV2,
    processedAt,
    totalPriceV2,
    shippingAddress,
    financialStatus,
    totalShippingPriceV2,
  } = order;

  return (
    <Container>
      <OrderDetailsContent>
        <OrderDetailsHeader>
          <h2>{t("Order ID:")} {name}</h2>
          <h6>{formatDate(processedAt)}</h6>
        </OrderDetailsHeader>
        <OrderDetailsContentItem className="p-0">
          <OrderSummaryDelivered>
            <OrderSummaryDeliveredItem>
              <h3>{t("Ordered Summary")}</h3>
              <div className="summary">
                <p className="status">
                  <strong>{t("Order Status")}</strong>:
                  <span
                    style={{
                      background:
                        financialStatus === "PAID" ? "#059669" : "#B91C1C",
                    }}
                  >
                    {financialStatus}
                  </span>
                </p>
                <p>
                  <strong>{t("Total Product(s)")}</strong>:
                  <span>{lineItems?.edges?.length}</span>
                </p>
                <p>
                  <strong>{t("Shipping Charge")}</strong>:
                  <span>{formatPrice(totalShippingPriceV2?.amount, locale)}</span>
                </p>
                <p>
                  <strong>{t("Tax")}</strong>:
                  <span>{formatPrice(totalTaxV2?.amount, locale)}</span>
                </p>
                <p>
                  <strong>{t("Total Amount")}</strong>:
                  <span>{formatPrice(totalPriceV2?.amount, locale)}</span>
                </p>
              </div>
            </OrderSummaryDeliveredItem>

            <OrderSummaryDeliveredItem>
              <h3>{t("Delivered To")}</h3>
              <address>
                <h4>{customer?.name}</h4>
                <p>
                  {`${shippingAddress?.address1}, ${shippingAddress?.address2}, ${shippingAddress?.city} - ${shippingAddress?.zip}`}
                </p>
                {customer?.phone && <p>{t("Contact:")} {customer?.phone}</p>}
              </address>
            </OrderSummaryDeliveredItem>
          </OrderSummaryDelivered>
        </OrderDetailsContentItem>

        <OrderDetailsContentItem>
          <OrdersTable>
            <TableResponsive responsive={true}>
              <Table bordered>
                <Thead>
                  <Tr style={{ background: "#f5f5f5" }}>
                    <Th>#</Th>
                    <Th>{t("Product")}</Th>
                    <Th>{t("Quantity")}</Th>
                    <Th>{t("Amount")}</Th>
                  </Tr>
                </Thead>

                <Tbody>
                  {lineItems?.edges?.map(({ node: lineItem }, indx) => (
                    <Tr key={order?.title}>
                      <Td>{indx + 1}</Td>
                      <Td>{lineItem?.title}</Td>
                      <Td>{lineItem?.quantity}</Td>
                      <Td>{formatPrice(lineItem?.originalTotalPrice?.amount, locale)}</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableResponsive>
          </OrdersTable>
        </OrderDetailsContentItem>
      </OrderDetailsContent>
    </Container>
  );
};

export default OrderDetails;
