import styled, {css, devices, themeGet} from "@styled";

const display = css`
  font-family: ${themeGet("fonts.display")}, Georgia, serif;
  font-weight: 500;
  letter-spacing: -0.02em;
`;

const sectionPad = css`
  padding: 120px 0;

  ${devices.sm} {
    padding: 70px 0;
  }
`;

/* ---------- Manifesto ---------- */

export const ManifestoWrap = styled.section`
  ${sectionPad};
  position: relative;
  overflow: hidden;
  text-align: center;
  background: ${themeGet("colors.cream")};

  .mark {
    ${display};
    display: block;
    height: 70px;
    color: ${themeGet("colors.primary")};
    font-size: 140px;
    line-height: 1;
    opacity: 0.35;
  }

  blockquote {
    ${display};
    max-width: 980px;
    margin: 0 auto 36px;
    color: ${themeGet("colors.heading")};
    font-size: 52px;
    line-height: 1.15;

    em {
      color: ${themeGet("colors.primary")};
      font-weight: 400;
    }
  }

  .sign {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    color: ${themeGet("colors.text")};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;

    &:before,
    &:after {
      content: "";
      width: 40px;
      height: 1px;
      background: ${themeGet("colors.gold")};
    }
  }

  ${devices.md} {
    blockquote {
      font-size: 40px;
    }
  }

  ${devices.sm} {
    blockquote {
      font-size: 28px;
    }

    .mark {
      height: 50px;
      font-size: 100px;
    }
  }
`;

/* ---------- Personalise ---------- */

export const PersonaliseWrap = styled.section`
  ${sectionPad};
  background: ${themeGet("colors.white")};
`;

export const PersonalisePanel = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  overflow: hidden;
  border-radius: 28px;
  background: ${themeGet("colors.ink")};

  ${devices.md} {
    grid-template-columns: 1fr;
  }
`;

const materials = {
    wood: css`
      background:
        repeating-linear-gradient(92deg, rgba(90, 52, 24, 0.18) 0 2px, transparent 2px 11px),
        repeating-linear-gradient(88deg, rgba(255, 230, 190, 0.12) 0 1px, transparent 1px 23px),
        linear-gradient(135deg, #c99a63 0%, #b07d47 45%, #9a6534 100%);
      box-shadow: inset 0 0 40px rgba(70, 38, 14, 0.45), 0 40px 80px rgba(0, 0, 0, 0.5);

      .engraving {
        color: #4a2a12;
        text-shadow: 0 1px 0 rgba(255, 220, 170, 0.45), 0 -1px 1px rgba(40, 20, 5, 0.35);
      }
    `,
    slate: css`
      background:
        radial-gradient(circle at 20% 15%, rgba(255, 255, 255, 0.08), transparent 45%),
        repeating-linear-gradient(170deg, rgba(255, 255, 255, 0.03) 0 3px, transparent 3px 9px),
        linear-gradient(145deg, #4b4f55 0%, #33363b 55%, #26282c 100%);
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.5), 0 40px 80px rgba(0, 0, 0, 0.55);

      .engraving {
        color: #d9dbde;
        text-shadow: 0 0 1px rgba(255, 255, 255, 0.4);
      }
    `,
    glass: css`
      background:
        linear-gradient(115deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.04) 40%, rgba(255, 255, 255, 0.14) 100%),
        rgba(190, 215, 220, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.35);
      box-shadow: inset 0 0 40px rgba(255, 255, 255, 0.12), 0 40px 80px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(6px);

      .engraving {
        color: rgba(255, 255, 255, 0.86);
        text-shadow: 0 0 6px rgba(255, 255, 255, 0.35);
      }
    `,
};

export const PreviewStage = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 560px;
  padding: 60px 40px;
  background:
    radial-gradient(500px 360px at 50% 45%, rgba(201, 164, 106, 0.22), transparent 70%),
    #1d1a17;

  .label {
    position: absolute;
    top: 28px;
    left: 32px;
    color: rgba(255, 255, 255, 0.5);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }

  .plaque {
    position: relative;
    width: 100%;
    max-width: 430px;
    aspect-ratio: 1.45;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 30px;
    text-align: center;
    border-radius: 18px;
    transform: perspective(900px) rotateX(8deg) rotateY(-10deg);
    transition: background 0.5s ease, transform 0.6s ease;

    ${({$material}) => materials[$material] || materials.wood};
  }

  &:hover .plaque {
    transform: perspective(900px) rotateX(0deg) rotateY(0deg);
  }

  .engraving {
    ${display};
    max-width: 100%;
    overflow-wrap: anywhere;
    font-size: ${({$size}) => $size}px;
    line-height: 1.1;
    transition: color 0.4s ease;
  }

  .engraving-sub {
    margin-top: 14px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    opacity: 0.75;
  }

  .ornament {
    width: 60px;
    height: 1px;
    margin: 16px auto 0;
    background: currentColor;
    opacity: 0.5;
  }

  ${devices.sm} {
    min-height: 380px;
    padding: 70px 22px 40px;
  }
`;

export const PersonaliseForm = styled.div`
  padding: 70px 60px;
  color: ${themeGet("colors.white")};

  h2 {
    margin-bottom: 16px;
    color: ${themeGet("colors.white")};
    font-size: 44px;
    line-height: 1.1;

    em {
      color: ${themeGet("colors.gold")};
      font-weight: 400;
    }
  }

  > p {
    margin-bottom: 36px;
    color: rgba(255, 255, 255, 0.66);
    font-size: 15px;
    line-height: 1.8;
  }

  label {
    display: block;
    margin-bottom: 12px;
    color: rgba(255, 255, 255, 0.55);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  .field {
    position: relative;
    margin-bottom: 30px;

    input {
      width: 100%;
      padding: 18px 70px 18px 22px;
      color: ${themeGet("colors.white")};
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      font-size: 18px;
      outline: 0;
      transition: border-color 0.3s ease;

      &:focus {
        border-color: ${themeGet("colors.gold")};
      }
    }

    .count {
      position: absolute;
      top: 50%;
      right: 20px;
      color: rgba(255, 255, 255, 0.4);
      font-size: 12px;
      transform: translateY(-50%);
    }
  }

  .options {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 40px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  ${devices.lg} {
    padding: 56px 40px;
  }

  ${devices.sm} {
    padding: 44px 24px;

    h2 {
      font-size: 32px;
    }
  }
`;

export const OptionChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 18px;
  color: ${themeGet("colors.white")};
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  border-radius: 999px;
  font-size: 14px;
  transition: all 0.3s ease;

  .swatch {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: ${({$swatch}) => $swatch};
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);
  }

  &:hover {
    border-color: rgba(255, 255, 255, 0.5) !important;
  }

  ${({$active}) => $active && css`
    color: ${themeGet("colors.ink")};
    background: ${themeGet("colors.gold")};
    border-color: ${themeGet("colors.gold")} !important;

    &:hover {
      border-color: ${themeGet("colors.gold")} !important;
    }
  `}
`;

/* ---------- Budget ---------- */

export const BudgetWrap = styled.section`
  ${sectionPad};
  background: ${themeGet("colors.cream")};
`;

export const BudgetCard = styled.div`
  height: 100%;
  padding: 34px 30px 26px;
  background: ${themeGet("colors.white")};
  border-radius: 22px;
  border: 1px solid ${themeGet("colors.sand")};

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding-bottom: 22px;
    margin-bottom: 10px;
    border-bottom: 1px solid ${themeGet("colors.sand")};
  }

  .range {
    ${display};
    color: ${themeGet("colors.heading")};
    font-size: 32px;
  }

  .count {
    color: ${themeGet("colors.primary")};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li a {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 0;
    color: ${themeGet("colors.heading")};
    border-bottom: 1px dashed ${themeGet("colors.sand")};

    img {
      flex: 0 0 64px;
      width: 64px;
      height: 64px;
      object-fit: cover;
      border-radius: 12px;
      transition: transform 0.4s ease;
    }

    .name {
      flex: 1;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.4;
    }

    .price {
      ${display};
      font-size: 18px;
      white-space: nowrap;
    }

    &:hover {
      color: ${themeGet("colors.primary")};

      img {
        transform: scale(1.06);
      }
    }
  }

  li:last-child a {
    border-bottom: 0;
  }

  .emoji {
    display: flex;
    flex: 0 0 64px;
    width: 64px;
    height: 64px;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    background: ${themeGet("colors.cream")};
    border-radius: 12px;
  }
`;

/* ---------- Occasions ---------- */

export const OccasionWrap = styled.section`
  ${sectionPad};
  background: ${themeGet("colors.white")};
`;

export const OccasionRow = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 22px;

  ${devices.lg} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${devices.xs} {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
`;

export const OccasionTile = styled.a`
  display: block;
  text-align: center;
  color: ${themeGet("colors.heading")};

  .img {
    position: relative;
    overflow: hidden;
    margin-bottom: 18px;
    border-radius: 200px 200px 18px 18px;

    img {
      width: 100%;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1);
    }

    &:after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
    }
  }

  h3 {
    ${display};
    margin-bottom: 4px;
    font-size: 21px;
  }

  span {
    color: ${themeGet("colors.text3")};
    font-size: 12px;
    letter-spacing: 0.06em;
  }

  &:hover {
    color: ${themeGet("colors.primary")};

    img {
      transform: scale(1.07);
    }
  }
`;

/* ---------- Lookbook ---------- */

export const LookbookWrap = styled.section`
  ${sectionPad};
  background: ${themeGet("colors.ink")};
`;

export const LookbookGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(3, 220px);
  grid-template-areas:
    "a a b c"
    "a a d e"
    "f g g h";
  gap: 16px;

  ${["a", "b", "c", "d", "e", "f", "g", "h"].map((area, index) => `
    > a:nth-child(${index + 1}) { grid-area: ${area}; }
  `).join("")}

  ${devices.md} {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: 320px repeat(4, 200px);
    grid-template-areas:
      "a a"
      "b c"
      "d e"
      "f h"
      "g g";
  }

  ${devices.xs} {
    grid-template-rows: 240px repeat(4, 150px);
    gap: 10px;
  }
`;

export const LookItem = styled.a`
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 18px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.1s cubic-bezier(0.2, 0.7, 0.2, 1), filter 0.6s ease;
  }

  .caption {
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 12px 16px;
    color: ${themeGet("colors.heading")};
    background: rgba(255, 255, 255, 0.94);
    border-radius: 12px;
    font-size: 13px;
    font-weight: 600;
    opacity: 0;
    transform: translateY(12px);
    transition: all 0.4s ease;

    strong {
      ${display};
      color: ${themeGet("colors.primary")};
      font-size: 16px;
    }
  }

  &:hover {
    img {
      transform: scale(1.06);
    }

    .caption {
      opacity: 1;
      transform: none;
    }
  }

  @media (hover: none) {
    .caption {
      opacity: 1;
      transform: none;
      padding: 8px 12px;
      font-size: 12px;
    }
  }
`;
