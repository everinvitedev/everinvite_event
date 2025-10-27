import assest from "@/json/assest";
import { PreviewQuestionaryStyled } from "@/styles/StyledComponents/PreviewQuestionaryStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import {
  Box,
  Container,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import GiftPrefernece from "../GiftPreference/GiftPrefernece";
import InputWithCounter from "../InputWithCounter/InputWithCounter";

const foodTypeOptions = [
  {
    value: "non_veg",
    label: "Non- Vegetarian"
  },
  {
    value: "veg",
    label: "Vegetarian"
  },
  {
    value: "salad",
    label: "Salad etc as set by the event host"
  }
];

const PreviewQuestionary = () => {
  const [value, setValue] = useState("non_veg");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };
  return (
    <PreviewQuestionaryStyled className="cmn_gap">
      <i className="flower_img img3">
        <Image alt="" src={assest.party_flower_img4} width={45} height={48} />
      </i>
      <Container fixed>
        <Box className="preview_quest_inner">
          <i className="flower_img img1">
            <Image
              src={assest.party_flower_img_2}
              alt=""
              width={34}
              height={31}
            />
          </i>
          <i className="flower_img img2">
            <Image
              src={assest.party_flower_img3}
              alt=""
              width={18}
              height={20}
            />
          </i>
          <Box className="heading_wrap">
            <Typography className="title" variant="h2">
              Let’s Do The Summer Party
            </Typography>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet sagittis euismod tortor
              fringilla amet.
            </Typography>
          </Box>
          <Box className="form_wrap">
            <Box className="form_group">
              <Typography className="label_title">
                What kind of food do you like?
              </Typography>
              <RadioGroup
                className="food_type_radio_group"
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="controlled-radio-buttons-group"
                value={value}
                onChange={handleChange}
              >
                {foodTypeOptions.map((item, index) => (
                  <Box className="form_label_wrap">
                    <FormControlLabel
                      key={`foodType_${index + 1}`}
                      value={item.value}
                      control={<Radio />}
                      label={item.label}
                    />
                  </Box>
                ))}
              </RadioGroup>
            </Box>
            <Box className="form_group">
              <Typography className="label_title">
                How many members are coming in the party alongside you?
              </Typography>
              <Box className="member_count_wrap">
                <Grid container spacing={{ lg: 2, xs: 1 }}>
                  <Grid item lg={4} md={6} sm={6} xs={12}>
                    <Box className="count_box">
                      <InputWithCounter placeHolder="Total Adults" />
                    </Box>
                  </Grid>
                  <Grid item lg={4} md={6} sm={6} xs={12}>
                    <Box className="count_box">
                      <InputWithCounter placeHolder="Total Children" />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
            <Box className="form_group">
              <Typography className="label_title">
                Comment to the host
              </Typography>
              <Grid container>
                <Grid item lg={8} md={12} xs={12}>
                  <Box className="textarea_group">
                    <InputFieldCommon
                      multiline
                      rows={5}
                      placeholder="Write your comment here"
                    />
                  </Box>
                </Grid>
              </Grid>
            </Box>
            <Box className="gift_ref_box">
              <GiftPrefernece />
            </Box>
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              className="submit_btn"
            >
              Submit
            </CustomButtonPrimary>
          </Box>
        </Box>
      </Container>
    </PreviewQuestionaryStyled>
  );
};

export default PreviewQuestionary;
