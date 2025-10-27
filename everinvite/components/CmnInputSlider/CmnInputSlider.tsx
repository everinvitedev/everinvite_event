import { primaryColors } from "@/themes/_muiPalette";
import { Box, Chip, Slider, SliderProps, styled } from "@mui/material";
import React, { useEffect } from "react";

const CmnInputSliderStyled = styled(Box)`
  display: flex;
  align-items: center;
  .slider_wrap {
    flex-grow: 1;
    padding-right: 20px;
    line-height: 1;
    .MuiSlider-root {
      height: 3px;
      .MuiSlider-rail {
        background-color: ${primaryColors.colorF4F4F4};
      }
      .MuiSlider-track {
        border: none;
        background-color: ${primaryColors.primary2};
      }
      .MuiSlider-thumb {
        background-color: ${primaryColors.white};
        width: 14px;
        height: 14px;
        border-radius: 50%;
        box-shadow: 0 0 4px 0 rgba(166, 212, 212, 0.77);
      }
    }
  }
  .MuiChip-root {
    min-height: 25px;
    height: auto;
    border-radius: 35px;
    border: 1px solid ${primaryColors.colorDFE5EE};
    background-color: transparent;
    .MuiChip-label {
      font-size: 12px;
      font-weight: 400;
      color: ${primaryColors.primary};
    }
  }
`;

interface CmnInputSliderProps extends SliderProps {
  initialValue: number;
  sign?: string;
  getSliderValue?: any;
}

const CmnInputSlider: React.FC<CmnInputSliderProps & SliderProps> = ({
  initialValue,
  sign,
  getSliderValue,
  ...others
}) => {
  const [value, setValue] = React.useState<number>(initialValue);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number);
    getSliderValue(newValue);
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const customLabel = sign ? `${value}${sign}` : value;
  return (
    <CmnInputSliderStyled>
      <Box className="slider_wrap">
        <Slider value={value} onChange={handleChange} {...others} />
      </Box>
      <Chip label={customLabel} />
    </CmnInputSliderStyled>
  );
};

export default CmnInputSlider;
