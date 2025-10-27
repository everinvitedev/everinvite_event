import { EnvelopColorStyled } from "@/styles/StyledComponents/EnvelopColorStyled";
import { Button, ListItem } from "@mui/material";
import CommonOpton from "../CommonOption/CommonOptoon";

const enveloOptions = [
  {
    colorCode: "#DFDFDF"
  },
  {
    colorCode: "#F7D794"
  },
  {
    colorCode: "#F3A683"
  },
  {
    colorCode: "#778BEB"
  },
  {
    colorCode: "#E77F67"
  },
  {
    colorCode: "#CF6A87"
  },
  {
    colorCode: "#F19066"
  },
  {
    colorCode: "#F5CD79"
  },
  {
    colorCode: "#C44569"
  },
  {
    colorCode: "#F8A5C2"
  },
  {
    colorCode: "#63CDDA"
  },
  {
    colorCode: "#596275"
  },
  {
    colorCode: "#EA8685"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#EA8685"
  },
  {
    colorCode: "#574B90"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#3DC1D3"
  },
  {
    colorCode: "#E66767"
  },
  {
    colorCode: "#303952"
  },

  {
    colorCode: "#70A1FF"
  },
  {
    colorCode: "#5352ED"
  },
  {
    colorCode: "#DFE4EA"
  },
  {
    colorCode: "#F1F2F6"
  },
  {
    colorCode: "#2ED573"
  },

  {
    colorCode: "#63CDDA"
  },
  {
    colorCode: "#596275"
  },
  {
    colorCode: "#EA8685"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#EA8685"
  }
];

const EnvelopColors = () => {
  return (
    <CommonOpton title="Envelop Colors">
      <EnvelopColorStyled disablePadding>
        {enveloOptions.map((item, index) => (
          <ListItem disablePadding>
            <Button
              className={index === 0 ? "active" : ""}
              sx={{
                backgroundColor: item.colorCode,
                "&: hover": {
                  backgroundColor: item.colorCode
                }
              }}
            />
          </ListItem>
        ))}
      </EnvelopColorStyled>
    </CommonOpton>
  );
};

export default EnvelopColors;
