import { Box, Button, List, ListItem, Typography } from "@mui/material";

type pollOptionType = {
  option: string;
  optionVote: string;
};

interface PollsCardInterface {
  name: string;
  pollOption: pollOptionType[];
}

function PollsCard({ name, pollOption }: PollsCardInterface) {
  return (
    <Box className="pollListMenu">
      <Typography variant="h4" className="pollHead">
        {name}
      </Typography>
      <Box className="pollListMenuUl">
        <List>
          {pollOption.map((item, index) => (
            <ListItem key={`pollOptions_${index + 1}`}>
              <Button className="pollListInnrSc">
                <Typography variant="caption" className="optionNameList">
                  <Typography variant="caption">{item?.option}</Typography>
                </Typography>

                <Typography variant="caption" className="optionVote">
                  {item?.optionVote}
                </Typography>
              </Button>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}

export default PollsCard;
