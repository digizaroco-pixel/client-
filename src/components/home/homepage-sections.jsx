import {Col, Container, Row} from "@bootstrap";
import {FiEdit3, FiMapPin, FiPackage} from "react-icons/fi";
import SectionTitle from "@components/ui/section-title";
import {useTranslate} from "@utils/i18n";
import {
    ProcessCard,
    ProcessSection,
    PromiseItem,
    PromiseStrip
} from "./homepage-sections.style";

const promises = [
    {
        Icon: FiMapPin,
        title: "Made locally in Bavaria",
        content: "From our workshop in Vaterstetten near Munich.",
    },
    {
        Icon: FiEdit3,
        title: "Personalised to your idea",
        content: "Names, messages and motifs can be made to order.",
    },
    {
        Icon: FiPackage,
        title: "One-off pieces & small batches",
        content: "Thoughtful gifts and practical pieces, made with care.",
    },
];

const steps = [
    {
        title: "Share your idea",
        content: "Tell us what you would like made or personalised.",
    },
    {
        title: "Agree the details",
        content: "We confirm the material, design and price before production begins.",
    },
    {
        title: "Made with care",
        content: "Your piece is made in our Vaterstetten workshop near Munich.",
    },
];

export const HomePromises = () => {
    const t = useTranslate();

    return (
        <PromiseStrip>
            <Container>
                <Row>
                    {promises.map(({Icon, title, content}) => (
                        <Col md={4} key={title}>
                            <PromiseItem>
                                <span className="promise-icon"><Icon/></span>
                                <div>
                                    <h3>{t(title)}</h3>
                                    <p>{t(content)}</p>
                                </div>
                            </PromiseItem>
                        </Col>
                    ))}
                </Row>
            </Container>
        </PromiseStrip>
    );
};

export const HomeProcess = () => {
    const t = useTranslate();

    return (
        <ProcessSection>
            <Container>
                <SectionTitle
                    align="center"
                    mb={60}
                    title={t("From first idea to finished piece")}
                    content={t("A clear, personal process—agreed with you at every step.")}
                />
                <Row>
                    {steps.map(({title, content}, index) => (
                        <Col md={4} key={title} className="mb-4 mb-md-0">
                            <ProcessCard>
                                <span className="step-number">0{index + 1}</span>
                                <h3>{t(title)}</h3>
                                <p>{t(content)}</p>
                            </ProcessCard>
                        </Col>
                    ))}
                </Row>
            </Container>
        </ProcessSection>
    );
};
