import Link from "next/link";
import {useRouter} from "next/router";
import cn from "classnames";
import navData from "@data/nav";
import PropTypes from "prop-types";
import {IoIosArrowDown} from "react-icons/io";
import {Container, Col, Row} from "@bootstrap";
import {NavbarWrap, Nav, NavList, SubMenu} from "./desktop-nav.style";
import {useTranslate} from "@utils/i18n";

const DesktopNav = ({bg, className, inline}) => {
    const t = useTranslate();
    const router = useRouter();
    const matches = (link) => link === "/" ? router.pathname === "/" : router.asPath.startsWith(link);
    const activeIndex = navData.findIndex((navItem) => matches(navItem.link));

    const nav = (
                        <Nav>
                            <NavList>
                                {navData.map((navItem, index) => (
                                    <li key={index} className={cn(navItem.submenu && "dropdown", index === activeIndex && "active")}>
                                        <Link href={navItem.link}>
                                            <a>
                                                {t(navItem.text)}
                                                {navItem.submenu && <IoIosArrowDown/>}
                                            </a>
                                        </Link>

                                        {navItem.submenu && (
                                            <SubMenu>
                                                {navItem.submenu.map((item) => (
                                                    item.list.map((subItem, index) => (
                                                        <li key={index}>
                                                            <Link href={subItem.link}>{t(subItem.text)}</Link>
                                                        </li>
                                                    ))
                                                ))}
                                            </SubMenu>
                                        )}
                                    </li>
                                ))}
                            </NavList>
                        </Nav>
    );

    if (inline) {
        return (
            <NavbarWrap bg="transparent" $inline className={cn(className)}>
                {nav}
            </NavbarWrap>
        );
    }

    return (
        <NavbarWrap bg={bg} className={cn(className)}>
            <Container>
                <Row>
                    <Col>
                        {nav}
                    </Col>
                </Row>
            </Container>
        </NavbarWrap>
    );
};

DesktopNav.propTypes = {
    bg: PropTypes.string,
    inline: PropTypes.bool
};


export default DesktopNav;