import styled, {css, devices, space, themeGet} from "@styled";

export const SectionText = styled.p`
  max-width: 465px;

  ${devices.sm} {
    max-width: 100%;
  }
`

export const Title = styled.h2`
  font-size: 44px;
  line-height: 1.12;
  margin-bottom: 16px;
  font-weight: 500;

  ${devices.sm} {
    font-size: 32px;
  }
`

export const SectionTitleWrap = styled.div`
  ${space};
  text-align: ${props => props.align ? props.align : 'center'};

  ${SectionText} {
    ${props => props.align === "center" && css`
      margin: auto;
    `}

    ${props => props.align === "right" && css`
      margin-left: auto;
    `}
  }
}
`