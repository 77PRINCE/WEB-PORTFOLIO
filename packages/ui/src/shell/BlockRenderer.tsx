import type { BlockConfig, Locale, PortfolioSnapshot } from "@folio/contracts";
import { CollectionGridBlock } from "../blocks/CollectionGridBlock";
import { ContactFormBlock } from "../blocks/ContactFormBlock";
import { CtaBlock } from "../blocks/CtaBlock";
import { DividerBlock } from "../blocks/DividerBlock";
import { HeroBlock } from "../blocks/HeroBlock";
import { LogoWallBlock } from "../blocks/LogoWallBlock";
import { RichTextBlock } from "../blocks/RichTextBlock";
import { SocialLinksBlock } from "../blocks/SocialLinksBlock";
import { StatsBlock } from "../blocks/StatsBlock";
import { TechStackBlock } from "../blocks/TechStackBlock";
import { TimelineBlock } from "../blocks/TimelineBlock";
import { VideoSpotlightBlock } from "../blocks/VideoSpotlightBlock";
import { SectionShell } from "./SectionShell";

export interface BlockRendererProps {
  block: BlockConfig;
  locale: Locale;
  snapshot: PortfolioSnapshot;
}

export function BlockRenderer({ block, locale, snapshot }: BlockRendererProps) {
  const renderInner = () => {
    switch (block.type) {
      case "hero": {
        const eyebrow = block.props.eyebrow?.[locale];
        return (
          <HeroBlock
            locale={locale}
            profile={snapshot.profile}
            socialLinks={snapshot.socialLinks}
            ctas={block.props.ctas}
            showPortrait={block.props.showPortrait}
            showSocials={block.props.showSocials}
            {...(eyebrow ? { eyebrow } : {})}
          />
        );
      }
      case "rich-text":
        return (
          <RichTextBlock
            heading={block.props.heading[locale]}
            paragraphs={block.props.paragraphs.map((p) => p[locale])}
          />
        );
      case "collection-grid": {
        const eyebrow = block.props.eyebrow?.[locale];
        const viewAllHref = block.props.viewAllHref
          ? `/${locale}${block.props.viewAllHref}`
          : undefined;
        return (
          <CollectionGridBlock
            locale={locale}
            snapshot={snapshot}
            heading={block.props.heading[locale]}
            collection={block.props.collection}
            source={block.props.source}
            limit={block.props.limit}
            columns={block.props.columns}
            {...(eyebrow ? { eyebrow } : {})}
            {...(viewAllHref ? { viewAllHref } : {})}
          />
        );
      }
      case "video-spotlight": {
        const eyebrow = block.props.eyebrow?.[locale];
        const video = block.props.videoSlug
          ? snapshot.videos.find((v) => v.slug === block.props.videoSlug)
          : snapshot.videos[0];
        return (
          <VideoSpotlightBlock
            locale={locale}
            heading={block.props.heading[locale]}
            video={video}
            {...(eyebrow ? { eyebrow } : {})}
          />
        );
      }
      case "timeline": {
        const eyebrow = block.props.eyebrow?.[locale];
        const items = snapshot.timeline
          .filter((item) => block.props.include.includes(item.kind))
          .slice(0, block.props.limit);
        return (
          <TimelineBlock
            locale={locale}
            heading={block.props.heading[locale]}
            items={items}
            {...(eyebrow ? { eyebrow } : {})}
          />
        );
      }
      case "tech-stack": {
        const eyebrow = block.props.eyebrow?.[locale];
        const items = block.props.featuredOnly
          ? snapshot.techItems.filter((t) => t.featured)
          : snapshot.techItems;
        return (
          <TechStackBlock
            locale={locale}
            heading={block.props.heading[locale]}
            items={items}
            {...(eyebrow ? { eyebrow } : {})}
          />
        );
      }
      case "logo-wall": {
        const eyebrow = block.props.eyebrow?.[locale];
        return (
          <LogoWallBlock
            locale={locale}
            heading={block.props.heading[locale]}
            sponsors={snapshot.sponsors}
            {...(eyebrow ? { eyebrow } : {})}
          />
        );
      }
      case "social-links": {
        const heading = block.props.heading?.[locale];
        return (
          <SocialLinksBlock socialLinks={snapshot.socialLinks} {...(heading ? { heading } : {})} />
        );
      }
      case "stats":
        return <StatsBlock locale={locale} items={block.props.items} />;
      case "cta": {
        const eyebrow = block.props.eyebrow?.[locale];
        const secondaryCta = block.props.secondaryCta;
        return (
          <CtaBlock
            locale={locale}
            heading={block.props.heading[locale]}
            text={block.props.text[locale]}
            primaryCta={block.props.primaryCta}
            {...(eyebrow ? { eyebrow } : {})}
            {...(secondaryCta ? { secondaryCta } : {})}
          />
        );
      }
      case "contact-form":
        return (
          <ContactFormBlock
            locale={locale}
            profile={snapshot.profile}
            heading={block.props.heading[locale]}
            description={block.props.description[locale]}
          />
        );
      case "divider":
        return <DividerBlock style={block.props.style} />;
    }
  };

  return <SectionShell shell={block.shell}>{renderInner()}</SectionShell>;
}
