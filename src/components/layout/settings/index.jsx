import Logo from "@components/ui/logo";
import Select from "@components/ui/select";
import settings from "@data/settings";
import OffCanvas from "@components/ui/offCanvas";
import {OffCanvasCloseBtn, OffCanvasHead} from "@components/ui/offCanvas/style";
import {SettingsWrap, SettingsItem, SettingsFooter} from "@components/layout/settings/settings.style";
import {BiSupport} from "react-icons/bi";
import {useRouter} from "next/router";
import {useTranslate} from "@utils/i18n";

const SettingsSidebar = ({isOpen, onHandler}) => {
    const router = useRouter();
    const t = useTranslate();

    return (
        <OffCanvas onHandler={onHandler} open={isOpen}>
            <OffCanvasHead>
                <Logo
                    width={120}
                    height={36}
                />
                <OffCanvasCloseBtn onClick={() => onHandler()}>x</OffCanvasCloseBtn>
            </OffCanvasHead>

            <SettingsWrap>
                <SettingsItem>
                    <Select
                        label={t("Language")}
                        options={settings.languages}
                        value={settings.languages.find((language) => language.value === router.locale)}
                        onChange={(language) => language && router.push(router.asPath, router.asPath, {locale: language.value})}
                    />
                </SettingsItem>

                <SettingsItem>
                    <p>{t("Prices are shown in euros (EUR).")}</p>
                </SettingsItem>
            </SettingsWrap>

            <SettingsFooter>
                <div className="support">
                    <BiSupport/>
                    <a href="/contact">{t("Contact")}</a>
                </div>
                <p>
                    © FormWerk 3D
                </p>
            </SettingsFooter>
        </OffCanvas>
    );
};

export default SettingsSidebar;
