import assest from "@/json/assest";
import { DashboardWrapperStyled } from "@/styles/StyledComponents/DashboardWrapperStyled";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import DashboardMenuIcon from "@/ui/Icons/DashboardMenuIcon";
import { Box, Button, Container, Typography } from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";
import DashboardSidebar from "../DashboardSidebar/DashboardSidebar";
import Wrapper from "../wrapper/Wrapper";

interface DashboardInterface {
  heading?: string;
  children: React.ReactNode;
  pageName?: string;
  pageDescription?: string;
}
function DashboardWrapper({
  heading,
  children,
  pageName,
  pageDescription = ""
}: DashboardInterface) {
  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(false);
  const handelDashboardToggleMenu = () => {
    setDashboardMenuOpen(!dashboardMenuOpen);
  };
  return (
    <DashboardWrapperStyled>
      <Wrapper
        pageName={pageName}
        pageDescription={pageDescription}
        isLoggedIn
        isDasBoardHeader
      >
        <Box className="dashboardWrapper">
          <Image
            className="dashFloat imgs1"
            src={assest?.dashboardShape1}
            width={27}
            height={26}
            alt="no repeat"
          />
          <Image
            className="dashFloat imgs2"
            src={assest?.dashboardShape2}
            width={18}
            height={21}
            alt="no repeat"
          />
          <Image
            className="dashFloat imgs3"
            src={assest?.dashboardShape3}
            width={40}
            height={41}
            alt="no repeat"
          />
          <Image
            className="dashFloat imgs4"
            src={assest?.dashboardShape4}
            width={55}
            height={85}
            alt="no repeat"
          />
          <Container fixed>
            <Box className="dashboardRow">
              <Box
                className={
                  dashboardMenuOpen
                    ? "dashboardClmnLft active"
                    : "dashboardClmnLft"
                }
              >
                <Button
                  type="button"
                  className="dashBoardMenu_closeBtn"
                  onClick={handelDashboardToggleMenu}
                >
                  <CloseIconModal />
                </Button>
                <DashboardSidebar />
              </Box>

              <Box className="dashboardClmnRtt">
                <Button
                  className="mobileSidebar_btn"
                  onClick={handelDashboardToggleMenu}
                >
                  <DashboardMenuIcon />
                  Dashboard
                </Button>
                <Typography variant="h4" className="dashCmnHd">
                  {heading}
                </Typography>
                {children}
              </Box>
            </Box>
          </Container>
        </Box>
      </Wrapper>
      <Box
        className={
          dashboardMenuOpen ? "overlayDashboard active" : "overlayDashboard"
        }
        onClick={handelDashboardToggleMenu}
      />
    </DashboardWrapperStyled>
  );
}

export default DashboardWrapper;
