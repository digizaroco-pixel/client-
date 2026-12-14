import Link from "next/link";
import { useSelector } from "react-redux";
import OrdersList from "@components/account/orders";
import { Li, Row, Col, Container } from "@bootstrap";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import CustomerAddress from "@components/account/address";
import {
  AccountNav,
  TabContentTitle,
  TabContentHeader,
  AccountTabContent,
  AccountContentWrap,
} from "./account.style";
import {
  AiOutlineIdcard,
  AiOutlineLogout,
  AiOutlineSetting,
  AiOutlineShopping,
  AiOutlineDashboard,
} from "react-icons/ai";
import SettingsContent from "./settings";
import {useTranslate} from "@utils/i18n";

const AccountPageContent = (props) => {
  const customer = useSelector((state) => state.customer);
  const t = useTranslate();

  return (
    <AccountContentWrap {...props}>
      <Container>
        <Tabs>
          <Row>
            <Col md={4} lg={3}>
              <AccountNav>
                <TabList>
                  <Tab>
                    <AiOutlineDashboard /> {t("Dashboard")}
                  </Tab>
                  <Tab>
                    <AiOutlineShopping /> {t("Orders")}
                  </Tab>
                  <Tab>
                    <AiOutlineIdcard /> {t("Address")}
                  </Tab>
                  <Tab>
                    <AiOutlineSetting /> {t("Settings")}
                  </Tab>
                  <Li>
                    <AiOutlineLogout />
                    <Link href="/logout">{t("Logout")}</Link>
                  </Li>
                </TabList>
              </AccountNav>
            </Col>

            <Col md={8} lg={9}>
              <TabPanel>
                <AccountTabContent>
                  <TabContentHeader>
                    <TabContentTitle>{t("Dashboard")}</TabContentTitle>
                  </TabContentHeader>

                  <p>
                    {t("Hello,")} <strong>{customer?.displayName}. </strong>
                    ({t("If not")} <strong>{customer?.firstName}!</strong>
                    <Link href="/logout"> {t("Logout")}</Link>)
                  </p>
                  <p>
                    {t("From your account dashboard you can check recent orders, manage addresses and update your account details.")}
                  </p>
                </AccountTabContent>
              </TabPanel>

              <TabPanel>
                <AccountTabContent>
                  <TabContentHeader>
                    <TabContentTitle>{t("Orders")}</TabContentTitle>
                  </TabContentHeader>
                  <OrdersList />
                </AccountTabContent>
              </TabPanel>

              <TabPanel>
                <AccountTabContent>
                  <CustomerAddress />
                </AccountTabContent>
              </TabPanel>

              <TabPanel>
                <AccountTabContent>
                  <TabContentHeader>
                    <TabContentTitle>{t("Settings")}</TabContentTitle>
                  </TabContentHeader>
                  <SettingsContent />
                </AccountTabContent>
              </TabPanel>
            </Col>
          </Row>
        </Tabs>
      </Container>
    </AccountContentWrap>
  );
};

export default AccountPageContent;
