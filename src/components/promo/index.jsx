import cn from "classnames";
import Link from "next/link";
import PropTypes from "prop-types";
import parse from "react-html-parser";
import Image from "@components/ui/image";
import {PromoItem, PromoInfo, PromoContent, PromoTitle} from "./promo.style";
import {useTranslate} from "@utils/i18n";

const Promo = ({title, content, thumb, slug, className, align}) => {
    const t = useTranslate();

    return (
        <Link href={slug} passHref>
            <PromoItem
                className={cn(className)}
            >
                <figure>
                    <Image
                        src={thumb}
                        alt={t(title)}
                        width={570}
                        height={290}
                        objectFit="cover"
                        layout="responsive"
                    />
                </figure>
                <PromoInfo align={align ? align : 'left'}>
                    <PromoContent>
                        <PromoTitle>{parse(t(title))}</PromoTitle>
                        {content && <p>{t(content)}</p>}
                    </PromoContent>
                </PromoInfo>
            </PromoItem>
        </Link>
    );
};

Promo.propTypes = {
    align: PropTypes.string,
    content: PropTypes.string,
    className: PropTypes.string,
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    thumb: PropTypes.string.isRequired,
};

export default Promo;