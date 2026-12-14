import cn from "classnames";
import Link from "next/link";
import PropTypes from "prop-types";
import styled, {css, devices, themeGet} from "@styled";
import {useTranslate} from "@utils/i18n";

const LogoWrap = styled.div`
  &.logo--desktop {
    ${devices.md} {
      display: none;
    }
  }

  &.logo--mobile {
    display: none;

    ${devices.md} {
      display: block;
    }
  }

  a {
    display: flex;
    overflow: hidden;
    position: relative;
    align-items: center;
    text-decoration: none;

    ${({width}) => width && css`
      width: ${width + 'px'};
    `}

    ${({height}) => height && css`
      height: ${height + 'px'};
    `}
  }
`

const BrandWordmark = styled.span`
  display: flex;
  flex-direction: column;
  justify-content: center;
  line-height: 1;

  .brand-name {
    color: #292b2d;
    font-family: ${themeGet("fonts.heading")};
    font-size: 25px;
    font-weight: 700;
    letter-spacing: -0.8px;
    white-space: nowrap;
  }

  .brand-accent {
    margin-left: 3px;
    color: ${themeGet("colors.primary")};
    font-size: 21px;
  }

  .brand-tagline {
    margin-top: 5px;
    color: ${themeGet("colors.text")};
    font-family: ${themeGet("fonts.body")};
    font-size: 7px;
    font-weight: 600;
    letter-spacing: 1px;
    white-space: nowrap;
  }

  ${devices.md} {
    .brand-name {
      font-size: 17px;
      letter-spacing: -0.4px;
    }

    .brand-accent {
      font-size: 15px;
    }

    .brand-tagline {
      font-size: 5px;
      letter-spacing: 0.55px;
    }
  }
`

const Logo = ({width, height, className}) => {
    const t = useTranslate();

    return (
        <LogoWrap width={width} height={height} className={cn(className)}>
            <Link href="/">
                <a aria-label="FormWerk 3D">
                    <BrandWordmark>
                        <span className="brand-name">
                            FormWerk<span className="brand-accent">3D</span>
                        </span>
                        <span className="brand-tagline">{t("3D PRINTING · LASER ENGRAVING")}</span>
                    </BrandWordmark>
                </a>
            </Link>
        </LogoWrap>
    );
};

Logo.defaultProps = {
    width: 172,
    height: 40
}

Logo.propTypes = {
    width: PropTypes.number,
    height: PropTypes.number,
}

export default Logo;