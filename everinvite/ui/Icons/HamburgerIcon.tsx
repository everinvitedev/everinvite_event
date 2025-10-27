import { CustomIconProps } from "@/interface/icons.interface";

function HamburgerIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "4"}
      height={IconHeight || "20"}
      viewBox="0 0 4 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="2" cy="2.66797" r="2" fill={IconColor || "#BBBBBB"} />
      <circle cx="2" cy="10" r="2" fill={IconColor || "#BBBBBB"} />
      <circle cx="2" cy="17.3359" r="2" fill={IconColor || "#BBBBBB"} />
    </svg>
  );
}

export default HamburgerIcon;
