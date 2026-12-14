import Image from "next/image";
import {Container, Col, Row} from "@bootstrap";
import {CopyrightText, FooterBottomWrapper} from "./footer.style";
import {useTranslate} from "@utils/i18n";

const FooterBottom = ({bg}) => {
    const t = useTranslate();

    return (
        <FooterBottomWrapper
            bg={bg}
            pt={[15, null, null, 25]}
            pb={[10, null, null, 20]}
        >
            <Container>
                <Row className="flex-sm-row-reverse">
                    <Col md={6} className="text-center text-md-right">
                        <div className="payment-link">
                            <Image
                                src="/images/icons/payment.png"
                                alt={t("Payment Method")}
                                width={243}
                                height={21}
                            />
                        </div>
                    </Col>

                    <Col md={6} className="text-center text-md-left">
                        <CopyrightText>
                            © FormWerk 3D
                        </CopyrightText>
                    </Col>
                </Row>
            </Container>
        </FooterBottomWrapper>
    );
};

export default FooterBottom;
