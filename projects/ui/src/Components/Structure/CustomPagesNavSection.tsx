import { useTheme } from "@emotion/react";
import { Box, Popover } from "@mantine/core";
import { useState } from "react";
import { NavLink } from "react-router";
import { Icon } from "../../Assets/Icons";
import { CustomPage, customPages } from "../../user_variables";
import { getCustomPagePath, useInArea } from "../../Utility/utility";
import { StyledUserDropdown } from "./BasicAuth/HeaderSectionLoggedIn";

const CustomPageNavLink = ({
  page,
  onClick,
}: {
  page: CustomPage;
  onClick: () => void;
}) => {
  const onThisPage = useInArea([page.path]);
  return (
    <NavLink
      onClick={onClick}
      to={getCustomPagePath(page)}
      className={`navLink ${onThisPage ? "active" : ""}`}
    >
      {page.title}
    </NavLink>
  );
};

const CustomPagesNavSection = () => {
  const theme = useTheme();
  const [opened, setOpened] = useState(false);
  const inAnyCustomPageArea = useInArea(
    customPages?.map((page) => page.path) ?? []
  );

  if (!customPages.length) {
    return null;
  }
  return (
    <Box
      style={{
        padding: "0 12px",
        // TODO: The navbar uses classes: should refactor this into a style file.
        borderBottom: inAnyCustomPageArea ? "2px solid " + theme.primary : "",
      }}
    >
      <Popover
        position="bottom"
        opened={opened}
        onChange={setOpened}
        // Keeps the menu next to its button in the DOM, and so in the Tab order.
        withinPortal={false}
      >
        <Popover.Target>
          <button
            className="userLoginArea loggedIn"
            onClick={() => setOpened(!opened)}
          >
            <div
              className="dropdownContainer"
              style={
                inAnyCustomPageArea
                  ? // TODO: The navbar uses classes: should refactor this into a style file.
                    { color: theme.primary }
                  : {}
              }
            >
              Navigation
              <Icon.DownArrow
                className={`dropdownArrow canRotate ${opened ? "rotate180" : ""}`}
              />
            </div>
          </button>
        </Popover.Target>
        <StyledUserDropdown>
          {customPages.map((page) => (
            <CustomPageNavLink
              key={page.path}
              page={page}
              onClick={() => setOpened(false)}
            />
          ))}
        </StyledUserDropdown>
      </Popover>
    </Box>
  );
};

export default CustomPagesNavSection;
