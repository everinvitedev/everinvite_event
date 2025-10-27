/* eslint-disable react/no-array-index-key */
import { OrderHistoryWrap } from "@/styles/StyledComponents/OrderHistoryWrap";
import { Grid } from "@mui/material";
import OrderHistoryCard, {
  OrderHistoryCardProp
} from "../OrderHistoryCard/OrderHistoryCard";

const orderHistoryList: OrderHistoryCardProp[] = [
  {
    chipText: "Invitations"
  },
  {
    chipText: "Greetings"
  },
  {
    chipText: "Group Greetings"
  }
];

const OrderHistory = () => {
  return (
    <OrderHistoryWrap>
      <Grid container spacing={2.5}>
        {orderHistoryList.map((data, index) => (
          <Grid item xs={12} key={index}>
            <OrderHistoryCard {...data} />
          </Grid>
        ))}
      </Grid>
    </OrderHistoryWrap>
  );
};

export default OrderHistory;
