import {Container, Col, Row, Form} from "@bootstrap";
import {
    ContactMap,
    ContactWrapper,
    ContactInfoItem,
    ContactContentWrap,
    ContactContentTitle, ContactInfoMethod, ContactInfoText, ContactForm
} from "@components/contact/contact.style";
import {InputField} from "@components/checkout/checkout-form.style";
import Input, {TextArea} from "@components/ui/input";
import Button from "@components/ui/button";
import {useTranslate} from "@utils/i18n";

const Contact = (props) => {
    const t = useTranslate();

    return (
        <ContactWrapper {...props}>
            <Container>
                <ContactMap mb={60}>
                    <iframe
                        src="https://maps.google.com/maps?q=Vaterstetten%2C%20Germany&t=&z=13&ie=UTF8&iwloc=&output=embed"/>
                </ContactMap>

                <Row>
                    <Col lg={4}>
                        <ContactContentWrap className="h-100">
                            <ContactContentTitle>
                                {t("Contact Info")}
                            </ContactContentTitle>

                            <ContactInfoItem>
                                <ContactInfoMethod>
                                    {t("Phone:")}
                                </ContactInfoMethod>
                                <ContactInfoText>
                                    <p>{t("Contact us through the message form and we will reply within 24 hours on working days.")}</p>
                                </ContactInfoText>
                            </ContactInfoItem>

                            <ContactInfoItem>
                                <ContactInfoMethod>
                                    {t("Email:")}
                                </ContactInfoMethod>
                                <ContactInfoText>
                                    <p>{t("No public email address is available. Please use the contact form.")}</p>
                                </ContactInfoText>
                            </ContactInfoItem>

                            <ContactInfoItem>
                                <ContactInfoMethod>
                                    {t("Address:")}
                                </ContactInfoMethod>
                                <ContactInfoText>
                                    <p>{t("Vaterstetten near Munich, Germany")}</p>
                                </ContactInfoText>
                            </ContactInfoItem>
                        </ContactContentWrap>
                    </Col>

                    <Col lg={8}>
                        <ContactContentWrap mt={[30, null, null, 0]}>
                            <ContactContentTitle>
                                {t("Get In Touch")}
                            </ContactContentTitle>

                            <ContactForm>
                                <Form>
                                    <InputField>
                                        <Row>
                                            <Col md={6}>
                                                <Input
                                                    id="firstName"
                                                    name="firstName"
                                                    label={t("First Name")}
                                                />
                                            </Col>

                                            <Col md={6} className="mt-3 mt-md-0">
                                                <Input
                                                    id="lastName"
                                                    name="lastName"
                                                    label={t("Last Name")}
                                                />
                                            </Col>
                                        </Row>
                                    </InputField>

                                    <InputField>
                                        <Input
                                            id="subject"
                                            name="subject"
                                            label={t("Subject")}
                                        />
                                    </InputField>

                                    <InputField>
                                        <TextArea
                                            rows={8}
                                            id="message"
                                            name="message"
                                            label={t("Message")}
                                        />
                                    </InputField>

                                    <Button
                                        tag="button"
                                        type="submit"
                                        color="white"
                                        bg="primary"
                                        hvrBg="secondary"
                                        className="w-100"
                                        fontSize="standard"
                                        textTransform="uppercase"
                                    >
                                        {t("Send Message")}
                                    </Button>
                                </Form>
                            </ContactForm>
                        </ContactContentWrap>
                    </Col>
                </Row>
            </Container>
        </ContactWrapper>
    );
};

export default Contact;
