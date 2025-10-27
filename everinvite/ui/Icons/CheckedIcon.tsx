import { CustomIconProps } from "@/interface/icons.interface";

function CheckedIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "20"}
      height={IconHeight || "21"}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        y="0.875"
        width="20"
        height="20"
        rx="2"
        fill={IconColor || "#198C8C"}
      />
      <path
        d="M14.5428 6.75L8.93819 11.9495L6.56793 9.42001L5 10.8893L8.82925 14.9757L16 8.32953L14.5428 6.75Z"
        fill="white"
      />
    </svg>
  );
}

export default CheckedIcon;
