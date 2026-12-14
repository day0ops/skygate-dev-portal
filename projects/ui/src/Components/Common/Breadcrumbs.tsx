import { css } from "@emotion/react";
import styled from "@emotion/styled";
import React, { useContext } from "react";
import { Link } from "react-router";
import { Icon } from "../../Assets/Icons";
import { AppContext } from "../../Context/AppContext";
import { ContentWidthDiv } from "../../Styles/ContentWidthHelpers";
import { sectionLabelCSS } from "../../Styles/typography";

// Styled as the dashboard's small uppercase labels.
const BreadcrumbList = styled(ContentWidthDiv)(
  ({ theme }) => css`
    padding-top: 14px;
    padding-bottom: 5px;
    min-height: 45px;

    display: flex;
    align-items: center;
    gap: 8px;

    a,
    div {
      ${sectionLabelCSS}
    }
    svg {
      width: 10px;
      height: 10px;
      * {
        stroke: ${theme.muted};
      }
    }
  `
);

const BreadcrumbItemLink = styled(Link)(
  ({ theme }) => css`
    color: ${theme.textMuted};
    transition: color 0.2s;
    &:hover,
    &:focus-visible,
    &:active {
      color: ${theme.defaultText};
    }
  `
);

const BreadcrumbItem = styled.div(
  ({ theme }) => css`
    color: ${theme.primary};
  `
);

const Breadcrumbs = ({
  items,
}: {
  items: { link?: string; label: string }[];
}) => {
  const { pageContentIsWide } = useContext(AppContext);

  return (
    <BreadcrumbList pageContentIsWide={pageContentIsWide}>
      {items.map((it, idx) => {
        if (idx === items.length - 1 || !it.link) {
          return <BreadcrumbItem key={idx}>{it.label}</BreadcrumbItem>;
        }
        return (
          <React.Fragment key={idx}>
            <BreadcrumbItemLink to={it.link}>{it.label}</BreadcrumbItemLink>
            <Icon.RightArrow />
          </React.Fragment>
        );
      })}
    </BreadcrumbList>
  );
};

export default Breadcrumbs;
