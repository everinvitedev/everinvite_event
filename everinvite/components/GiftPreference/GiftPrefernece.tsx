import { giftPreferenceData } from "@/json/mock/giftPreference,mock";
import { GiftPreferenceStlyed } from "@/styles/StyledComponents/GiftPreferenceStyled";
import { Stack, Typography } from "@mui/material";
import Link from "next/link";

const GiftPrefernece = () => {
  return (
    <GiftPreferenceStlyed>
      <Typography variant="h2" className="title">
        Gift Preference
      </Typography>
      <Stack
        className="gift_wrap"
        direction="row"
        spacing={{ lg: 3, mb: 2, sm: 2, xs: 0 }}
      >
        {giftPreferenceData.map((item, index) => (
          <Link
            href={item.url}
            className="gift_link"
            key={`giftLink_${index + 1}`}
          >
            <i className="gift_ico">
              <img src={item.giftImg} alt="" />
            </i>
            <Typography className="link_text">Buy Gift</Typography>
          </Link>
        ))}
      </Stack>
    </GiftPreferenceStlyed>
  );
};

export default GiftPrefernece;
