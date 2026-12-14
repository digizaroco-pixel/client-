import settings from "@data/settings"
import {Form, Col, Row} from "@bootstrap";
import Select from "@components/ui/select";
import Input, {TextArea} from "@components/ui/input";
import {FormCheckout, InputField} from "@components/checkout/checkout-form.style";
import {useTranslate} from "@utils/i18n";

const CheckoutForm = () => {
    const t = useTranslate();

    return (
        <FormCheckout>
            <Form>
                <Row>
                    <Col md={6}>
                        <InputField>
                            <Input
                                id="first_name"
                                label={t("First Name")}
                            />
                        </InputField>
                    </Col>

                    <Col md={6}>
                        <InputField>
                            <Input
                                id="last_name"
                                label={t("Last Name")}
                            />
                        </InputField>
                    </Col>
                </Row>

                <InputField>
                    <Input
                        id="company"
                        label={t("Company Name")}
                    />
                </InputField>

                <InputField>
                    <Select
                        label={t("Country")}
                        name="country"
                        id="country"
                        options={settings.countries}
                    />
                </InputField>

                <InputField>
                    <Input
                        id="address"
                        name="address"
                        label={t("Street Address")}
                        placeholder={t("House number and street name")}
                    />
                    <div className="mt-3">
                        <Input
                            id="address2"
                            name="address2"
                            placeholder={t("Apartment, suite, unit etc.")}
                        />
                    </div>
                </InputField>

                <InputField>
                    <Input
                        id="city"
                        label={t("Town / City")}
                    />
                </InputField>

                <Row>
                    <Col md={6}>
                        <InputField>
                            <Input
                                id="state"
                                label={t("State / Division")}
                            />
                        </InputField>
                    </Col>

                    <Col md={6}>
                        <InputField>
                            <Input
                                id="zip"
                                label={t("Zip Code")}
                            />
                        </InputField>
                    </Col>
                </Row>

                <Row>
                    <Col md={6}>
                        <InputField>
                            <Input
                                id="phone"
                                label={t("Phone")}
                            />
                        </InputField>
                    </Col>

                    <Col md={6}>
                        <InputField>
                            <Input
                                id="email"
                                type="email"
                                label={t("Email")}
                            />
                        </InputField>
                    </Col>
                </Row>

                <InputField>
                    <TextArea
                        rows="5"
                        label={t("Order notes")}
                        placeholder={t("Notes about your order, e.g. special notes for delivery.")}
                    />
                </InputField>
            </Form>
        </FormCheckout>
    );
};

export default CheckoutForm;
