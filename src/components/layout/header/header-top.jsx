import cn from "classnames";
import Link from "next/link";
import {useRouter} from "next/router";
import PropTypes from "prop-types";
import Dropdown from "@components/ui/dropdown";
import {Col, Container, DropdownItem, Row} from "@bootstrap";
import {HeaderTopWrap, HeaderTopMessage, HeaderTopSetLanCurr} from "@components/layout/header/header.style";
import {useTranslate} from "@utils/i18n";

const HeaderTop = ({className}) => {
    const router = useRouter();
    const t = useTranslate();

    return (
        <HeaderTopWrap className={cn(className)}>
            <Container>
                <Row>
                    <Col md={5} lg={3} className="text-center text-md-left">
                        <HeaderTopMessage>
                            {t("3D printing and laser engraving from Vaterstetten near Munich")}
                        </HeaderTopMessage>
                    </Col>

                    <Col md={7} lg={9}>
                        <HeaderTopSetLanCurr className="mt-2 mt-md-0">
                            <Dropdown heading={router.locale === "en" ? "English" : "Deutsch"} align="left">
                                <DropdownItem tag="li">
                                    <Link href={router.asPath} locale="de">Deutsch</Link>
                                </DropdownItem>
                                <DropdownItem tag="li">
                                    <Link href={router.asPath} locale="en">English</Link>
                                </DropdownItem>
                            </Dropdown>

                            <span className="currency-label">EUR (€)</span>
                        </HeaderTopSetLanCurr>
                    </Col>
                </Row>
            </Container>
        </HeaderTopWrap>
    );
};

HeaderTop.propTypes = {
    bg: PropTypes.string,
    className: PropTypes.string
};


export default HeaderTop;