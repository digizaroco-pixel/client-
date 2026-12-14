import styled, {css, devices, keyframes, themeGet} from "@styled";

const display = css`
  font-family: ${themeGet("fonts.display")}, Georgia, serif;
  font-weight: 500;
  letter-spacing: -0.02em;
`;

const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const floatY = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
  color: ${({$light}) => $light ? themeGet("colors.gold") : themeGet("colors.primary")};
  font-family: ${themeGet("fonts.body")};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;

  &:before {
    content: "";
    width: 28px;
    height: 1px;
    background: currentColor;
  }
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 52px;

  h2 {
    max-width: 620px;
    margin: 0;
    font-size: 46px;
    line-height: 1.1;
    color: ${({$light}) => $light ? themeGet("colors.white") : themeGet("colors.heading")};

    em {
      color: ${({$light}) => $light ? themeGet("colors.gold") : themeGet("colors.primary")};
      font-style: italic;
      font-weight: 400;
    }
  }

  p {
    max-width: 400px;
    margin: 0;
    color: ${({$light}) => $light ? "rgba(255,255,255,0.68)" : themeGet("colors.text")};
    font-size: 15px;
    line-height: 1.75;
  }

  ${devices.md} {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;

    h2 {
      font-size: 36px;
    }
  }

  ${devices.sm} {
    margin-bottom: 36px;

    h2 {
      font-size: 30px;
    }
  }
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: ${({$light}) => $light ? themeGet("colors.white") : themeGet("colors.heading")};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-bottom: 1px solid currentColor;
  padding-bottom: 6px;
  white-space: nowrap;

  svg {
    transition: transform 0.3s ease;
  }

  &:hover {
    color: ${({$light}) => $light ? themeGet("colors.gold") : themeGet("colors.primary")};

    svg {
      transform: translateX(4px);
    }
  }
`;

export const PillButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 18px 34px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  transition: all 0.35s ease;
  cursor: pointer;

  ${({variant}) => variant === "ghost" ? css`
    color: ${themeGet("colors.white")};
    border: 1px solid rgba(255, 255, 255, 0.32);

    &:hover {
      color: ${themeGet("colors.ink")};
      background: ${themeGet("colors.white")};
      border-color: ${themeGet("colors.white")};
    }
  ` : variant === "dark" ? css`
    color: ${themeGet("colors.white")};
    background: ${themeGet("colors.ink")};

    &:hover {
      color: ${themeGet("colors.white")};
      background: ${themeGet("colors.primary")};
    }
  ` : css`
    color: ${themeGet("colors.white")};
    background: ${themeGet("colors.primary")};
    box-shadow: 0 14px 34px rgba(168, 90, 36, 0.32);

    &:hover {
      color: ${themeGet("colors.ink")};
      background: ${themeGet("colors.gold")};
      box-shadow: 0 14px 34px rgba(201, 164, 106, 0.3);
    }
  `}

  svg {
    font-size: 16px;
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: translateX(4px);
  }

  ${devices.xs} {
    width: 100%;
  }
`;

/* ---------- Hero ---------- */

export const HeroWrap = styled.section`
  position: relative;
  overflow: hidden;
  padding: 110px 0 120px;
  color: ${themeGet("colors.white")};
  background:
    radial-gradient(900px 520px at 82% 30%, rgba(201, 164, 106, 0.2), transparent 60%),
    radial-gradient(700px 500px at 5% 100%, rgba(168, 90, 36, 0.22), transparent 60%),
    ${themeGet("colors.ink")};

  &:after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%);
  }

  .container {
    position: relative;
    z-index: 1;
  }

  ${devices.md} {
    padding: 80px 0 90px;
  }

  ${devices.sm} {
    padding: 56px 0 70px;
  }
`;

export const HeroContent = styled.div`
  padding-right: 30px;

  h1 {
    ${display};
    margin-bottom: 26px;
    color: ${themeGet("colors.white")};
    font-size: 68px;
    line-height: 1.04;

    em {
      color: ${themeGet("colors.gold")};
      font-style: italic;
      font-weight: 400;
    }
  }

  > p {
    max-width: 500px;
    margin-bottom: 40px;
    color: rgba(255, 255, 255, 0.72);
    font-size: 17px;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  ${devices.lg} {
    h1 {
      font-size: 62px;
    }
  }

  ${devices.md} {
    padding-right: 0;
    margin-bottom: 60px;
  }

  ${devices.sm} {
    h1 {
      font-size: 44px;
    }

    > p {
      font-size: 15px;
    }
  }
`;

export const HeroTrust = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  margin: 48px 0 0;
  padding: 30px 0 0;
  list-style: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    color: rgba(255, 255, 255, 0.82);
    font-size: 13px;
    line-height: 1.4;

    svg {
      flex: 0 0 auto;
      color: ${themeGet("colors.gold")};
      font-size: 20px;
    }
  }
`;

export const HeroVisual = styled.div`
  position: relative;
  height: 600px;

  .hero-main {
    position: absolute;
    top: 0;
    right: 0;
    width: 78%;
    height: 100%;
    overflow: hidden;
    border-radius: 220px 220px 24px 24px;
    box-shadow: 0 40px 90px rgba(0, 0, 0, 0.55);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .hero-card {
    position: absolute;
    left: 0;
    bottom: 54px;
    width: 46%;
    padding: 10px;
    background: ${themeGet("colors.cream")};
    border-radius: 20px;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.45);
    animation: ${floatY} 6s ease-in-out infinite;

    img {
      width: 100%;
      aspect-ratio: 4 / 4.4;
      object-fit: cover;
      border-radius: 14px;
    }

    span {
      display: block;
      padding: 12px 6px 4px;
      color: ${themeGet("colors.heading")};
      font-size: 13px;
      font-weight: 600;
    }
  }

  .hero-badge {
    position: absolute;
    top: 46px;
    left: 6%;
    width: 128px;
    height: 128px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: ${themeGet("colors.ink")};
    background: ${themeGet("colors.gold")};
    border-radius: 50%;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);

    strong {
      ${display};
      font-size: 34px;
      line-height: 1;
    }

    small {
      margin-top: 6px;
      padding: 0 14px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      line-height: 1.35;
      text-transform: uppercase;
    }
  }

  ${devices.lg} {
    height: 520px;
  }

  ${devices.sm} {
    height: 440px;

    .hero-main {
      width: 84%;
      border-radius: 160px 160px 20px 20px;
    }

    .hero-badge {
      width: 100px;
      height: 100px;
      top: 20px;
      left: 0;

      strong {
        font-size: 26px;
      }

      small {
        font-size: 8px;
      }
    }

    .hero-card {
      width: 52%;
      bottom: 24px;
    }
  }
`;

/* ---------- Marquee ---------- */

export const MarqueeWrap = styled.div`
  overflow: hidden;
  padding: 22px 0;
  color: ${themeGet("colors.white")};
  background: ${themeGet("colors.primary")};

  .track {
    display: flex;
    width: max-content;
    animation: ${marquee} 38s linear infinite;
  }

  span {
    ${display};
    display: inline-flex;
    align-items: center;
    gap: 34px;
    padding-right: 34px;
    font-size: 26px;
    font-style: italic;
    font-weight: 400;
    white-space: nowrap;

    &:after {
      content: "✦";
      color: ${themeGet("colors.gold")};
      font-size: 16px;
      font-style: normal;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none;
    }
  }
`;

/* ---------- Collections bento ---------- */

export const CollectionsWrap = styled.section`
  padding: 120px 0;
  background: ${themeGet("colors.cream")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr;
  grid-template-rows: 300px 300px;
  gap: 22px;

  > a:first-child {
    grid-row: span 2;

    h3 {
      font-size: 38px;
    }
  }

  ${devices.md} {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 380px 260px 260px;

    > a:first-child {
      grid-row: auto;
      grid-column: span 2;
    }
  }

  ${devices.xs} {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    grid-auto-rows: 280px;

    > a:first-child {
      grid-column: auto;
    }
  }
`;

export const BentoTile = styled.a`
  position: relative;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  padding: 32px;
  border-radius: 22px;
  color: ${themeGet("colors.white")};
  isolation: isolate;

  img {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.1s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  &:before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(180deg, rgba(21,19,17,0) 35%, rgba(21,19,17,0.82) 100%);
  }

  .tile-index {
    position: absolute;
    top: 26px;
    left: 30px;
    color: rgba(255, 255, 255, 0.85);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.2em;
  }

  .tile-arrow {
    position: absolute;
    top: 22px;
    right: 22px;
    width: 46px;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${themeGet("colors.ink")};
    background: rgba(255, 255, 255, 0.92);
    border-radius: 50%;
    font-size: 18px;
    transform: rotate(-45deg);
    transition: all 0.4s ease;
  }

  h3 {
    ${display};
    margin: 0 0 6px;
    color: ${themeGet("colors.white")};
    font-size: 26px;
    line-height: 1.15;
  }

  p {
    margin: 0;
    max-width: 320px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 14px;
  }

  &:hover {
    color: ${themeGet("colors.white")};

    img {
      transform: scale(1.07);
    }

    .tile-arrow {
      color: ${themeGet("colors.white")};
      background: ${themeGet("colors.primary")};
      transform: rotate(0deg);
    }
  }

  ${devices.sm} {
    padding: 24px;

    h3 {
      font-size: 26px;
    }
  }
`;

/* ---------- Spotlight ---------- */

export const SpotlightWrap = styled.section`
  padding: 120px 0;
  background: ${themeGet("colors.white")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const SpotlightMedia = styled.div`
  position: relative;
  padding: 0 40px 40px 0;

  .main {
    overflow: hidden;
    border-radius: 24px;

    img {
      width: 100%;
      aspect-ratio: 1 / 1.05;
      object-fit: cover;
    }
  }

  .thumb {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 40%;
    padding: 8px;
    background: ${themeGet("colors.white")};
    border-radius: 20px;
    box-shadow: 0 24px 50px rgba(28, 25, 22, 0.18);

    img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 14px;
    }
  }

  ${devices.md} {
    margin-bottom: 50px;
  }

  ${devices.sm} {
    padding: 0 20px 20px 0;
  }
`;

export const SpotlightContent = styled.div`
  padding-left: 40px;

  h2 {
    margin-bottom: 22px;
    font-size: 50px;
    line-height: 1.08;
  }

  .lead {
    margin-bottom: 30px;
    font-size: 16px;
    line-height: 1.8;
  }

  .price {
    display: flex;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 30px;

    strong {
      ${display};
      color: ${themeGet("colors.heading")};
      font-size: 38px;
    }

    span {
      color: ${themeGet("colors.text3")};
      font-size: 13px;
    }
  }

  ul {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px 24px;
    margin: 0 0 38px;
    padding: 28px 0;
    list-style: none;
    border-top: 1px solid ${themeGet("colors.sand")};
    border-bottom: 1px solid ${themeGet("colors.sand")};

    li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      color: ${themeGet("colors.heading")};
      font-size: 14px;

      svg {
        flex: 0 0 auto;
        margin-top: 3px;
        color: ${themeGet("colors.primary")};
      }
    }
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 28px;
  }

  ${devices.lg} {
    padding-left: 10px;

    h2 {
      font-size: 42px;
    }
  }

  ${devices.sm} {
    padding-left: 0;

    h2 {
      font-size: 34px;
    }

    ul {
      grid-template-columns: 1fr;
    }
  }
`;

/* ---------- Services ---------- */

export const ServicesWrap = styled.section`
  position: relative;
  padding: 120px 0;
  background: ${themeGet("colors.ink")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-left: 1px solid rgba(255, 255, 255, 0.12);

  ${devices.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${devices.xs} {
    grid-template-columns: 1fr;
  }
`;

export const ServiceCard = styled.a`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 360px;
  padding: 40px 34px;
  overflow: hidden;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  transition: background 0.45s ease;

  .num {
    color: rgba(255, 255, 255, 0.4);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.2em;
  }

  .icon {
    width: 58px;
    height: 58px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 34px 0 30px;
    color: ${themeGet("colors.gold")};
    border: 1px solid rgba(201, 164, 106, 0.4);
    border-radius: 50%;
    font-size: 24px;
    transition: all 0.45s ease;
  }

  h3 {
    ${display};
    margin-bottom: 12px;
    color: ${themeGet("colors.white")};
    font-size: 26px;
  }

  p {
    margin-bottom: 26px;
    color: rgba(255, 255, 255, 0.62);
    font-size: 14px;
    line-height: 1.75;
  }

  .more {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: auto;
    color: ${themeGet("colors.white")};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    opacity: 0.7;
    transition: opacity 0.3s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.04);

    .icon {
      color: ${themeGet("colors.ink")};
      background: ${themeGet("colors.gold")};
      border-color: ${themeGet("colors.gold")};
    }

    .more {
      opacity: 1;
    }
  }

  ${devices.sm} {
    min-height: 0;
    padding: 32px 26px;
  }
`;

/* ---------- Audiences ---------- */

export const AudienceWrap = styled.section`
  padding: 120px 0;
  background: ${themeGet("colors.cream")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const AudienceCard = styled.a`
  display: block;
  height: 100%;
  overflow: hidden;
  background: ${themeGet("colors.white")};
  border-radius: 20px;
  transition: transform 0.45s ease, box-shadow 0.45s ease;

  .media {
    overflow: hidden;

    img {
      width: 100%;
      aspect-ratio: 4 / 3.4;
      object-fit: cover;
      transition: transform 1s ease;
    }
  }

  .body {
    padding: 24px 24px 28px;
  }

  h3 {
    ${display};
    margin-bottom: 8px;
    font-size: 22px;
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.7;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 30px 60px rgba(28, 25, 22, 0.12);

    img {
      transform: scale(1.06);
    }
  }
`;

/* ---------- Workshop / values ---------- */

export const WorkshopWrap = styled.section`
  padding: 120px 0;
  background: ${themeGet("colors.white")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const WorkshopMosaic = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 18px;
  }

  .tall {
    grid-row: span 2;
  }

  > div {
    overflow: hidden;
    border-radius: 18px;
    min-height: 210px;
  }

  ${devices.md} {
    margin-bottom: 50px;
  }

  ${devices.xs} {
    > div {
      min-height: 150px;
    }
  }
`;

export const WorkshopContent = styled.div`
  padding-left: 50px;

  h2 {
    margin-bottom: 22px;
    font-size: 46px;
    line-height: 1.1;

    em {
      color: ${themeGet("colors.primary")};
      font-weight: 400;
    }
  }

  > p {
    margin-bottom: 36px;
    font-size: 16px;
    line-height: 1.8;
  }

  ${devices.lg} {
    padding-left: 20px;
  }

  ${devices.md} {
    padding-left: 0;
  }

  ${devices.sm} {
    h2 {
      font-size: 32px;
    }
  }
`;

export const FactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border-top: 1px solid ${themeGet("colors.sand")};

  > div {
    padding: 26px 20px 26px 0;
    border-bottom: 1px solid ${themeGet("colors.sand")};

    &:nth-child(odd) {
      padding-right: 24px;
      border-right: 1px solid ${themeGet("colors.sand")};
    }

    &:nth-child(even) {
      padding-left: 24px;
    }
  }

  strong {
    ${display};
    display: block;
    margin-bottom: 6px;
    color: ${themeGet("colors.primary")};
    font-size: 34px;
    line-height: 1.1;
  }

  span {
    color: ${themeGet("colors.text")};
    font-size: 13px;
    line-height: 1.5;
  }

  ${devices.xs} {
    grid-template-columns: 1fr;

    > div {
      padding: 20px 0 !important;
      border-right: 0 !important;
    }
  }
`;

/* ---------- FAQ ---------- */

export const FaqWrap = styled.section`
  padding: 120px 0 100px;
  background: ${themeGet("colors.cream")};

  ${devices.sm} {
    padding: 70px 0;
  }
`;

export const FaqIntro = styled.div`
  position: sticky;
  top: 120px;
  padding-right: 40px;

  h2 {
    margin-bottom: 20px;
    font-size: 46px;
    line-height: 1.1;
  }

  p {
    margin-bottom: 30px;
    font-size: 15px;
    line-height: 1.8;
  }

  ${devices.md} {
    position: static;
    margin-bottom: 40px;
    padding-right: 0;
  }

  ${devices.sm} {
    h2 {
      font-size: 32px;
    }
  }
`;

export const FaqItem = styled.div`
  border-bottom: 1px solid #ddd2c3;

  &:first-child {
    border-top: 1px solid #ddd2c3;
  }

  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 28px 0;
    color: ${themeGet("colors.heading")};
    text-align: left;
    ${display};
    font-size: 22px;
    line-height: 1.3;

    .sign {
      position: relative;
      flex: 0 0 38px;
      width: 38px;
      height: 38px;
      border: 1px solid #cfc2b0;
      border-radius: 50%;
      transition: all 0.35s ease;

      &:before,
      &:after {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 12px;
        height: 1.5px;
        background: currentColor;
        transform: translate(-50%, -50%);
        transition: transform 0.35s ease;
      }

      &:after {
        transform: translate(-50%, -50%) rotate(90deg);
      }
    }

    &:hover .sign {
      color: ${themeGet("colors.white")};
      background: ${themeGet("colors.primary")};
      border-color: ${themeGet("colors.primary")};
    }
  }

  .answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.4s ease;

    > div {
      overflow: hidden;
    }

    p {
      max-width: 620px;
      padding-bottom: 28px;
      margin: 0;
      font-size: 15px;
      line-height: 1.8;
    }
  }

  ${({$open}) => $open && css`
    button .sign {
      color: ${themeGet("colors.white")};
      background: ${themeGet("colors.ink")};
      border-color: ${themeGet("colors.ink")};

      &:after {
        transform: translate(-50%, -50%) rotate(0deg);
      }
    }

    .answer {
      grid-template-rows: 1fr;
    }
  `}

  ${devices.sm} {
    button {
      padding: 22px 0;
      font-size: 18px;
    }
  }
`;

/* ---------- Final CTA ---------- */

export const FinalCta = styled.section`
  padding: 0;
  margin-bottom: -40px;
  background: linear-gradient(180deg, ${themeGet("colors.cream")} 50%, ${themeGet("colors.white")} 50%);

  .cta-box {
    position: relative;
    overflow: hidden;
    padding: 90px 80px;
    border-radius: 28px;
    color: ${themeGet("colors.white")};
    background:
      radial-gradient(600px 400px at 90% 0%, rgba(201, 164, 106, 0.35), transparent 60%),
      ${themeGet("colors.ink")};

    img {
      position: absolute;
      right: -40px;
      bottom: -60px;
      width: 420px;
      opacity: 0.22;
      border-radius: 50%;
      pointer-events: none;
    }
  }

  h2 {
    position: relative;
    max-width: 640px;
    margin-bottom: 20px;
    color: ${themeGet("colors.white")};
    font-size: 54px;
    line-height: 1.06;

    em {
      color: ${themeGet("colors.gold")};
      font-weight: 400;
    }
  }

  p {
    position: relative;
    max-width: 520px;
    margin-bottom: 38px;
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
    line-height: 1.8;
  }

  .actions {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  ${devices.md} {
    .cta-box {
      padding: 70px 44px;
    }

    h2 {
      font-size: 42px;
    }
  }

  ${devices.sm} {
    .cta-box {
      padding: 50px 26px;
      border-radius: 20px;
    }

    h2 {
      font-size: 32px;
    }

    img {
      display: none;
    }
  }
`;
