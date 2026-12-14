import Button from "@components/ui/button";
import {IoIosSend} from "react-icons/io";
import {Form, FormGroup, Label} from "@bootstrap";
import {FormNewsletter, Input} from "./newsletter.style";
import {useTranslate} from "@utils/i18n";

const NewsletterForm = () => {
    const t = useTranslate();

    return (
        <FormNewsletter mt={20}>
            <Form>
                <FormGroup className="mb-0">
                    <Label className="sr-only" for="newsletterInput">{t("Newsletter")}</Label>
                    <Input
                        type="email"
                        id="newsletterInput"
                        placeholder={t("Enter E-mail Adheres")}
                    />
                    <Button
                        tag="button"
                        color="white"
                        bg="primary"
                        hvrBg="heading"
                    >
                        <IoIosSend/>
                        {t("Subscribe")}
                    </Button>
                </FormGroup>
            </Form>
        </FormNewsletter>
    );
};

export default NewsletterForm;