import styled, {space, color, themeGet, devices} from "@styled";

export const CopyrightText = styled.p`
  color: ${themeGet('colors.white')};
  font-size: 13px;
  font-family: ${themeGet('fonts.heading')};
  line-height: 26px;
  
  .company-name {
      color: ${themeGet('colors.white')};
      font-weight: ${themeGet('fontWeights.heading')};
      
      &:hover {
          color: ${themeGet('colors.primary')};
      }
  }
  
  svg{
      margin: 0 1px;
      vertical-align: middle;
      color: ${themeGet('colors.danger')};
      font-size: ${themeGet('fontSizes.standard')};
  }
`

export const FooterBottomWrapper = styled.div`
  ${color}
  ${space}
  background-color: ${themeGet('colors.ink')};
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  p {
    color: rgba(255, 255, 255, 0.55);
  }
`

export const WidgetWrapper = styled.div`
  ${space};
  ${color};
  background-color: ${themeGet('colors.ink')};
  overflow: hidden;

  h4 {
    margin-bottom: 22px;
    color: ${themeGet('colors.gold')};
    font-family: ${themeGet('fonts.body')};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.22em;
  }

  .footer-lead {
    max-width: 340px;
    margin-bottom: 16px;
    color: ${themeGet('colors.white')};
    font-family: ${themeGet('fonts.display')}, Georgia, serif;
    font-size: 24px;
    line-height: 1.3;
  }

  .about-text {
    color: rgba(255, 255, 255, 0.58);
  }

  .widget-list li a {
    color: rgba(255, 255, 255, 0.78);

    &:hover {
      color: ${themeGet('colors.gold')};
    }
  }

  input {
    border-color: rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    padding-left: 22px;
    text-transform: none;

    &::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

    &:focus {
      border-color: ${themeGet('colors.gold')};
    }
  }

  button {
    border-radius: 999px;
    padding: 15px 30px;
  }

  .footer-wordmark {
    margin-top: 80px;
    color: transparent;
    font-family: ${themeGet('fonts.display')}, Georgia, serif;
    font-size: clamp(48px, 12vw, 176px);
    font-weight: 500;
    line-height: 0.85;
    letter-spacing: -0.04em;
    text-align: center;
    white-space: nowrap;
    -webkit-text-stroke: 1px rgba(201, 164, 106, 0.35);
    user-select: none;
  }

  ${devices.sm} {
    .footer-wordmark {
      margin-top: 50px;
    }
  }
`

export const FooterWrap = styled.footer`
  ${space};
  ${color};
`
export const SocialIcons = styled.ul`
  ${space};

  li {
    a {
      color: ${themeGet('colors.offWhite')};
      display: flex !important;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      margin-right: 6px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      text-align: center;
      background-color: transparent;
      display: block;
      border-radius: ${themeGet('radii.circle')};

      &:hover {
        background-color: ${themeGet('colors.primary')};
      }
    }
  }
`