import CommonTab from "@/components/CommonTab/CommonTab";
import { EventTabList } from "@/json/mock/greetingsCardEvent";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";

function Index() {
  return (
    <DashboardWrapper
      pageName={pageTabMock.myEvent.name}
      pageDescription={pageTabMock.myEvent.description}
      heading="My Events"
    >
      <DashboardEventsStyled>
        <CommonTab tablist={EventTabList} />
      </DashboardEventsStyled>
    </DashboardWrapper>
  );
}

export default Index;
