import { Box } from "@mantine/core";
import { useContext } from "react";
import { ReactComponent as HeroMap } from "../../../Assets/hero-map.svg?react";
import { AppContext } from "../../../Context/AppContext";
import { bannerImageURL } from "../../../user_variables";
import Breadcrumbs from "../Breadcrumbs";
import { BannerStyles as Styles } from "./BannerHeading.style";

/**
 * The page banner: breadcrumbs, then a glass card with the title, description and any
 * extra content, set over a backdrop.
 * @param title the heading, usually a `BannerHeadingTitle`
 * @param description text under the heading
 * @param fullIcon optional large icon to the left of the heading
 * @param additionalContent optional content under the description
 * @param tall gives the banner the home page's extra height
 * @param breadcrumbItems trail shown above the banner
 * @param bgImageURL backdrop image. Falls back to `VITE_BANNER_IMAGE_URL`, then to the
 * built-in world map.
 */
export function BannerHeading({
  title,
  description,
  fullIcon,
  additionalContent,
  tall,
  breadcrumbItems,
  bgImageURL,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  fullIcon?: React.ReactNode;
  additionalContent?: React.ReactNode;
  tall?: boolean;
  breadcrumbItems?: { link?: string; label: string }[];
  bgImageURL?: string;
}) {
  const { pageContentIsWide } = useContext(AppContext);

  const bgImage = bgImageURL || bannerImageURL || undefined;

  // The home banner is the only tall one. Wide pages always use the short layout.
  const isTall = !!tall && !pageContentIsWide;
  const showsMap = !bgImage;

  return (
    <>
      <Breadcrumbs items={breadcrumbItems ?? []} />
      <Styles.BannerHeadingContentContainer
        pageContentIsWide={pageContentIsWide}
        tall={!!tall}
        showsMap={showsMap}
      >
        <Styles.BannerContent tall={isTall} showsMap={showsMap}>
          {!!fullIcon && (
            <Styles.BigLeftIconContainer>
              {fullIcon}
            </Styles.BigLeftIconContainer>
          )}
          <Styles.BannerCardRightContent>
            {title}
            <Styles.DescriptionText>{description}</Styles.DescriptionText>
            {!!additionalContent && <Box mt="20px">{additionalContent}</Box>}
          </Styles.BannerCardRightContent>
        </Styles.BannerContent>

        {bgImage ? (
          <Styles.BannerImageContainer pageContentIsWide={pageContentIsWide}>
            <img src={bgImage} alt="background" />
          </Styles.BannerImageContainer>
        ) : isTall ? (
          <Styles.BannerHeroMap>
            <HeroMap />
          </Styles.BannerHeroMap>
        ) : (
          <Styles.BannerMapBand>
            <HeroMap />
          </Styles.BannerMapBand>
        )}
      </Styles.BannerHeadingContentContainer>
    </>
  );
}
