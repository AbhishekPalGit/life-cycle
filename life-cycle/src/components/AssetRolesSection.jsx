import { ASSET_ROLES } from '../data/fundData';
import { Reveal } from './Reveal';

export function AssetRolesSection() {
  return (
    <section className="cream" id="assets">
      <Reveal>
        <span className="tag">Diversified in one fund</span>
        <h2>
          The role of each asset <em>in your fund</em>
        </h2>
        <p className="sub">A mix of asset classes, each with a clear role.</p>

        <div className="grid g5">
          {ASSET_ROLES.map((asset) => (
            <div className="card asset" key={asset.title}>
              <div className="ic" style={{ background: asset.bg }}>
                {asset.icon}
              </div>
              <h4 style={asset.titleColor ? { color: asset.titleColor } : undefined}>
                {asset.title}
              </h4>
              <h5>{asset.subtitle}</h5>
              <p>{asset.description}</p>
            </div>
          ))}
        </div>

        <div className="banner">
          The glide path decides how much of each, based on years left to 2056.
        </div>
        <p className="note">
          Investment universe as per the SID. Allocation to gold/silver ETFs, ETCDs and InvITs is
          0–10%. Arbitrage may be used near maturity; window to be confirmed against the SID.{' '}
          <span className="tbc">TO CONFIRM</span>
        </p>
      </Reveal>
    </section>
  );
}
