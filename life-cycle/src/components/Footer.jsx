import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../data/fundData';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-links">
          <Link to="/">Overview</Link>
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
          <Link to="/invest">Invest in NFO</Link>
          <Link to="/documents">SID / KIM &amp; Presentation</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>

        <p>
          <b>Disclaimer:</b> This document is for informational purposes only and does not constitute
          investment advice or constitute an offer or solicitation to sell or buy any securities. The
          views expressed herein are based on internal data, publicly available information and other
          sources believed to be reliable. There is no assurance that any investment strategy or
          Scheme will achieve its objectives or avoid losses. Certain statements may contain
          forward-looking information; actual results may differ materially due to various risks and
          uncertainties. Past performance of the sponsors, asset management company or any Scheme of
          the fund does not guarantee or indicate future results/returns. Neither the AMC, Trustee
          Company, sponsors or its affiliates nor any person connected with them shall accept any
          liability arising from the use of this information. Investors are advised to read all
          scheme-related documents carefully before investing. Investment in mutual funds involves
          risks, including the possible loss of principal.
        </p>
        <br />
        <p>Jio BlackRock Mutual Fund, SEBI Registration No. MF/085/25/11.</p>
        <br />
        <p>
          <b>
            Mutual Fund investments are subject to market risks, read all scheme related documents
            carefully.
          </b>
        </p>
      </div>
    </footer>
  );
}
