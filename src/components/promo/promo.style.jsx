import styled, {css, devices, themeGet} from "@styled";

export const PromoTitle = styled.h3`
  font-size: 30px;
  line-height: 1.15;
  margin-bottom: 12px;
  color: ${themeGet('colors.heading')};
  font-family: ${themeGet('fonts.display')}, Georgia, serif;
  font-weight: 500;
  letter-spacing: -0.01em;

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
  border-radius: 22px;
  transform: translateZ(0);

  &:hover img {
    transform: scale(1.05);
  }

  figure {
    margin: 0;
  }

  img {
    width: 100%;
    transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
`