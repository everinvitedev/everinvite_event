import { useDebounce } from "@/hooks/utils/useDebounce";
import assest from "@/json/assest";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import { Button } from "@mui/material";
import Image from "next/image";
import React, { memo, useEffect, useRef, useState } from "react";

const ColorPicker = ({ defaultValue, getUserGivenColor=()=>{} }: any) => {
  const colorRef = useRef<any>(null);
  const [userGivenColor, setUserGivenColor] = useState(defaultValue);
  const debouncedValue = useDebounce(userGivenColor, 500);

  const colorHandler = (color: any) => setUserGivenColor(color);
  const activeColorInputHAndler = () => {
    if (!!colorRef.current) {
      colorRef.current.click();
    }
  };
  useEffect(() => {
    if (!!debouncedValue) {
      getUserGivenColor(debouncedValue);
    }
  }, [debouncedValue]);
  useEffect(() => {
    !!defaultValue && setUserGivenColor(defaultValue);
  }, [defaultValue]);
  return (
    <>
      <InputFieldCommon
        value={userGivenColor || "#000"}
        onChange={(e) => colorHandler(e.target.value)}
      />
      <Button
        type="button"
        className="color_pick_btn"
        sx={{ position: "relative" }}
      >
        <Image
          src={assest.color_picker_img}
          width={32}
          height={32}
          alt=""
          onClick={activeColorInputHAndler}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)"
          }}
        />
        <input
          ref={colorRef}
          type="color"
          value={userGivenColor}
          onChange={(e) =>
            // handleTextEditor("fill", e.target.value)
            colorHandler(e.target.value)
          }
          style={{
            opacity: "0"
          }}
        />
      </Button>
    </>
  );
};

export default memo(ColorPicker);
