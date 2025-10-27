import { InputWithCounterStyled } from "@/styles/StyledComponents/InputWithCounterStyled";
import { Button, TextField } from "@mui/material";
import React, { useState } from "react";

interface InputWithCounterProps {
  placeHolder: string;
}

const InputWithCounter: React.FC<InputWithCounterProps> = ({ placeHolder }) => {
  const [count, setCount] = useState(0);

  const handleIncrCount = () => {
    setCount((count) => count + 1);
  };

  const handleDecrCount = () => {
    if (count > 0) {
      setCount((count) => count - 1);
    }
  };

  return (
    <InputWithCounterStyled>
      <Button type="button" className="count_btn" onClick={handleDecrCount}>
        -
      </Button>
      <TextField
        type="number"
        placeholder={placeHolder}
        value={count > 0 ? count : ""}
      />
      <Button type="button" className="count_btn" onClick={handleIncrCount}>
        +
      </Button>
    </InputWithCounterStyled>
  );
};

export default InputWithCounter;
