import styled, {devices, themeGet} from "@styled";

export const PromiseStrip = styled.section`
  padding: 40px 0;
  background: ${themeGet("colors.white")};
  border-bottom: 1px solid ${themeGet("colors.sand")};
`

export const PromiseItem = styled.div`
  display: flex;
  height: 100%;
  align-items: center;
  padding: 6px 24px;

  .promise-icon {
    width: 56px;
    height: 56px;
    display: flex;
    flex: 0 0 56px;
    align-items: center;
    justify-content: center;
    margin-right: 18px;
    color: ${themeGet("colors.primary")};
    background: ${themeGet("colors.copperLight")};
    border-radius: 50%;
    font-size: 22px;
  }

  h3 {
    margin: 0 0 4px;
    color: ${themeGet("colors.heading")};
    font-family: ${themeGet("fonts.display")}, Georgia, serif;
    font-size: 19px;
    font-weight: 500;
  }

  p {
    margin: 0;
    color: ${themeGet("colors.text")};
    font-size: 13px;
    line-height: 1.55;
  }

  ${devices.md} {
    padding: 12px 8px;
  }

  ${devices.sm} {
    padding: 12px 4px;
  }
`

export const ProcessSection = styled.section`
  padding: 120px 0;
  background: ${themeGet("colors.white")};

  ${devices.sm} {
    padding: 70px 0;
  }
`

export const ProcessCard = styled.div`
  position: relative;
  height: 100%;
  padding: 0 26px 0 0;

  &:before {
    content: "";
    display: block;
    height: 1px;
    margin-bottom: 34px;
    background: linear-gradient(90deg, ${themeGet("colors.primary")} 0 64px, ${themeGet("colors.sand")} 64px);
  }

  .step-number {
    display: block;
    margin-bottom: 18px;
    color: ${themeGet("colors.sand")};
    font-family: ${themeGet("fonts.display")}, Georgia, serif;
    font-size: 72px;
    font-weight: 400;
    line-height: 1;
  }

  h3 {
    margin-bottom: 12px;
    color: ${themeGet("colors.heading")};
    font-family: ${themeGet("fonts.display")}, Georgia, serif;
    font-size: 26px;
    font-weight: 500;
  }

  p {
    margin: 0;
    color: ${themeGet("colors.text")};
    font-size: 15px;
    line-height: 1.75;
  }

  ${devices.sm} {
    padding: 0;

    .step-number {
      font-size: 54px;
    }
  }
`
