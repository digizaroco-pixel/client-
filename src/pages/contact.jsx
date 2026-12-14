import Head from "next/head";
import settings from "@data/settings";
import Layout from "@components/layout";
import Breadcrumb from "@components/ui/breadcrumb";
import Contact from "@components/contact";
import {useTranslate} from "@utils/i18n";

const ContactPage = () => {
    const t = useTranslate();

    return (
        <Layout>
            <Head>
                <title>{t("Contact Us") + " :: " + t(settings?.title)}</title>
                <meta name="description" content={t(settings?.description)}/>
            </Head>

            <Breadcrumb
                py={[40, 80]}
                mb={[60, null, 100]}
                pageTitle="Contact"
            />

            <Contact/>
        </Layout>
    );
};

export default ContactPage;
