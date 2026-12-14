import styled, {devices, themeGet} from "@styled";

export const PromiseStrip = styled.section`
  padding: 26px 0;
  background: ${themeGet("colors.white")};
  border-bottom: 1px solid #ece8e1;
`

export const PromiseItem = styled.div`
  display: flex;
  height: 100%;
  align-items: center;
  padding: 6px 20px;

  &:not(:last-child) {
    border-right: 1px solid #ece8e1;
  }

  .promise-icon {
    width: 44px;
    height: 44px;
    display: flex;
    flex: 0 0 44px;
    align-items: center;
    justify-content: center;
    margin-right: 14px;
    color: ${themeGet("colors.primary")};
    background: #fff5ec;
    border-radius: 50%;
    font-size: 20px;
  }

  h3 {
    margin: 0 0 4px;
    color: ${themeGet("colors.heading")};
    font-size: 14px;
    font-weight: ${themeGet("fontWeights.subHeading")};
  }

  p {
    margin: 0;
    color: ${themeGet("colors.text")};
    font-size: 12px;
    line-height: 1.5;
  }

  ${devices.md} {
    padding: 12px 8px;
    border-right: 0 !important;
  }

  ${devices.sm} {
    justify-content: center;
    padding: 12px 4px;
  }
`

export const ProcessSection = styled.section`
  padding: 85px 0;
  background: linear-gradient(135deg, #f7f3ed 0%, #fbfaf8 100%);

  ${devices.sm} {
    padding: 60px 0;
  }
`

export const ProcessCard = styled.div`
  height: 100%;
  padding: 28px 26px;
  background: ${themeGet("colors.white")};
  border: 1px solid #ece6dc;
  box-shadow: 0 12px 32px rgba(48, 40, 31, 0.045);

  .step-number {
    display: inline-block;
    margin-bottom: 20px;
    color: ${themeGet("colors.primary")};
    font-size: 13px;
    font-weight: ${themeGet("fontWeights.heading")};
    letter-spacing: 1.5px;
  }

  h3 {
    margin-bottom: 10px;
    color: ${themeGet("colors.heading")};
    font-size: 19px;
    font-weight: ${themeGet("fontWeights.subHeading")};
  }

  p {
    margin: 0;
    color: ${themeGet("colors.text")};
    font-size: 14px;
    line-height: 1.7;
  }
`

export const ProjectCallout = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 42px;
  padding: 28px 32px;
  color: ${themeGet("colors.white")};
  background: #292b2d;

  h3 {
    margin-bottom: 5px;
    color: inherit;
    font-size: 20px;
    font-weight: ${themeGet("fontWeights.subHeading")};
  }

  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: 14px;
  }

  ${devices.sm} {
    align-items: flex-start;
    flex-direction: column;
    padding: 24px;
  }
`
