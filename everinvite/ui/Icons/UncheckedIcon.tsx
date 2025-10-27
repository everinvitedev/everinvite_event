import { CustomIconProps } from "@/interface/icons.interface";

function UncheckedIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "20"}
      height={IconHeight || "21"}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="1.375"
        width="19"
        height="19"
        rx="1.5"
        fill="white"
        stroke={IconColor || "#D7D7D7"}
      />
    </svg>
  );
}

export default UncheckedIcon;
