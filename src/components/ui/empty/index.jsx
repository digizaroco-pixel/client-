import cn from "classnames";
import PropTypes from 'prop-types';
import {EmptyContent} from "./style";
import {IoBagHandleOutline} from "react-icons/io5";
import {useTranslate} from "@utils/i18n";

const EmptyProduct = ({message, className}) => {
    const t = useTranslate();

    return (
        <EmptyContent className={cn(className)}>
            <IoBagHandleOutline/>
            {<h2>{t(message)}</h2>}
        </EmptyContent>
    );
};

EmptyProduct.defaultProps = {
    message: "There are no products!"
}

EmptyProduct.propTypes = {
    message: PropTypes.string,
};


export default EmptyProduct;
