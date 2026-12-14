import styled, {color, themeGet, css} from "@styled";

export const Nav = styled.nav`
  display: flex;
  justify-content: ${props => props.align ? props.align : 'center'};
`

export const NavList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 0;
  padding-left: 0;
  list-style: none;

  & > li {
    & + {
      li {
        margin-left: 40px;
      }
    }

    a {
      display: block;
      line-height: 60px;
      letter-spacing: .5px;
      text-decoration: none;
      text-transform: capitalize;
      color: ${themeGet('colors.white')};
      font-family: ${themeGet('fonts.body')};
      font-size: ${themeGet('fontSizes.standard')};

      svg {
        transform: translate(2px, 3px);
      }
    }

    &.dropdown {
      position: relative;

      &:hover {
        ul {
          pointer-events: visible;
          transform: none;
          opacity: 1;
          visibility: visible;
        }
      }
    }

    &:hover, &.active {
      & > a {
        color: ${themeGet('colors.primary')};
      }
    }
  }
`

export const SubMenu = styled.ul`
  background-color: ${themeGet('colors.white')};
  position: absolute;
  z-index: 2;
  text-align: left;
  min-width: 230px;
  left: -20px;
  padding: 10px 0;
  list-style: none;
  border-radius: 16px;
  border: 1px solid ${themeGet('colors.sand')};
  box-shadow: 0 24px 50px rgba(28, 25, 22, 0.12);
  transform-style: preserve-3d;
  transform: rotateX(-75deg);
  transform-origin: 0 0;
  transition: transform 0.4s, opacity 0.3s;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;

  li {

    a {
      display: block;
      line-height: 19px;
      padding: 10px 24px;
      height: auto;
      color: ${themeGet('colors.heading')};
      font-size: 14px;

      &:hover {
        color: ${themeGet('colors.primary')};
      }
    }
  }
`

export const NavbarWrap = styled.div`
  ${color};
  position: relative;

  ${({$inline}) => $inline && css`
    ${NavList} > li {
      & + li {
        margin-left: 34px;
      }

      > a {
        position: relative;
        line-height: 44px;
        color: ${themeGet("colors.heading")} !important;
        font-size: 14px;
        font-weight: 500;
        letter-spacing: 0.02em;

        &:after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 6px;
          height: 1px;
          background: ${themeGet("colors.primary")};
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }
      }

      &:hover > a,
      &.active > a {
        color: ${themeGet("colors.primary")} !important;

        &:after {
          transform: scaleX(1);
        }
      }
    }
  `}

  ${NavList} {
    & > li {
      a {
        ${({bg}) => bg !== "secondary" && css`
          color: ${themeGet("colors.secondary")};
        `}
      }

      &:hover, &.active {
        & > a {
          color: ${themeGet('colors.primary')};
        }

        ul {
          li {
            a {
              &:hover {
                color: ${themeGet('colors.primary')};
              }
            }
          }
        }
      }
    }
  }
`