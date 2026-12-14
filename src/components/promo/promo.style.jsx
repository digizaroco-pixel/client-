import styled, {css, devices, themeGet} from "@styled";

export const PromoTitle = styled.h3`
  font-size: 26px;
  line-height: 1.2;
  margin-bottom: 10px;
  color: ${themeGet('colors.heading')};
  font-weight: ${themeGet('fontWeights.subHeading')};

  ${devices.xs} {
    font-size: 22px;
  }
`
export const PromoContent = styled.div`
  align-self: center;
  max-width: 270px;

  p {
    margin-bottom: 0;
  }
`

export const PromoInfo = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  width: 65%;
  height: 100%;
  padding: 28px 32px;
  justify-content: flex-start;
  background: linear-gradient(
    90deg,
    #f7f4ef 0%,
    rgba(247, 244, 239, 0.96) 72%,
    rgba(247, 244, 239, 0) 100%
  );

  ${devices.xs} {
    width: 78%;
    padding: 18px;
  }

  ${props => props.align === 'right' && css`
    left: auto;
    right: 0;
    justify-content: flex-end;
    background: linear-gradient(
      270deg,
      #f7f4ef 0%,
      rgba(247, 244, 239, 0.96) 72%,
      rgba(247, 244, 239, 0) 100%
    );
  `}

  ${props => props.align === 'center' && css`
    justify-content: center;
    text-align: center;
  `}
`

export const PromoItem = styled.a`
  display: block;
  overflow: hidden;
  position: relative;
  margin-top: 30px;

  figure {
    margin: 0;
  }

  img {
    width: 100%;
    transition: ${themeGet('transition')};
  }
`