import Link from "next/link";
import {useState} from "react";
import PropTypes from "prop-types";
import {useRouter} from "next/router";
import {Form, Input} from "@bootstrap";
import {IoSearchOutline} from "react-icons/io5";
import {SearchBoxWrap, SearchBox, SearchButton} from "./style";
import {OffCanvasCloseBtn} from "@components/ui/offCanvas/style";
import {useTranslate} from "@utils/i18n";

const SearchForm = ({isShow, onHandler}) => {
    const router = useRouter();
    const t = useTranslate();
    const [searchParam, setSearchParam] = useState('');
    const popularSearches = router.locale === "en"
        ? [{label: "Lamp", term: "lamp"}, {label: "Glass", term: "glass"}]
        : [{label: "Lamp", term: "lampe"}, {label: "Glass", term: "glas"}];

    const onSearchFormHandler = (event) => {
        event.preventDefault();
        onHandler();
        router.push(`/search/${searchParam}`);
    }

    const onChangeHandler = (event) => {
        setSearchParam(event.target.value);
    }

    return (
        <SearchBoxWrap show={isShow}>
            <SearchBox>
                <div className="form-wrap">
                    <Form onSubmit={onSearchFormHandler}>
                        <Input
                            type="search"
                            name="search"
                            className="furns-form-control"
                            placeholder={t("Enter your search keyword...")}
                            onChange={onChangeHandler}
                        />
                        <SearchButton type="submit" onClick={onSearchFormHandler}>
                            <IoSearchOutline/>
                        </SearchButton>
                    </Form>

                    <div className="popular-searches">
                        <h4>{t("Popular Searches:")}</h4>
                        <ul>
                            {popularSearches.map(({label, term}) => (
                                <li key={term}><Link href={`/search/${term}`}>{t(label)}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <OffCanvasCloseBtn onClick={() => onHandler()}/>
                </div>
            </SearchBox>
            <div className="overlay" onClick={() => onHandler()}/>
        </SearchBoxWrap>
    );
};

SearchForm.propTypes = {
    isShow: PropTypes.bool.isRequired,
    onHandler: PropTypes.func.isRequired,
};

export default SearchForm;
