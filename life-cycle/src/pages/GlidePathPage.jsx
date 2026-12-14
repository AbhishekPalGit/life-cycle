import { AssetRolesSection } from '../components/AssetRolesSection';
import { FinalCta } from '../components/FinalCta';
import { GlidePathSection } from '../components/GlidePathSection';
import { PageBanner } from '../components/PageBanner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function GlidePathPage() {
  useDocumentTitle('Glide Path');

  return (
    <>
      <PageBanner
        crumb="Glide path"
        title="Interactive"
        accent="Glide Path"
        subtitle="Explore how JioBlackRock Life Cycle Fund 2056 shifts its asset allocation automatically as 2056 approaches."
      />
      <GlidePathSection />
      <AssetRolesSection />
      <FinalCta />
    </>
  );
}
