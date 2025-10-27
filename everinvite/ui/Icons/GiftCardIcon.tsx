/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function GiftCardIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "22"}
      height={IconHeight || "22"}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 21H14C19 21 21 19 21 14V8C21 3 19 1 14 1H8C3 1 1 3 1 8V14C1 19 3 21 8 21Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8 9C9.10457 9 10 8.10457 10 7C10 5.89543 9.10457 5 8 5C6.89543 5 6 5.89543 6 7C6 8.10457 6.89543 9 8 9Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M1.67188 17.9486L6.60187 14.6386C7.39187 14.1086 8.53187 14.1686 9.24187 14.7786L9.57187 15.0686C10.3519 15.7386 11.6119 15.7386 12.3919 15.0686L16.5519 11.4986C17.3319 10.8286 18.5919 10.8286 19.3719 11.4986L21.0019 12.8986"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
