/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function CustomiseIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "22"}
      height={IconHeight || "24"}
      viewBox="0 0 22 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.74935 22.4996H12.2693C13.2293 22.4996 13.8493 21.8196 13.6693 20.9896L13.2594 19.1797H8.75935L8.34935 20.9896C8.16935 21.7696 8.84935 22.4996 9.74935 22.4996Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M13.2605 19.1702L14.9905 17.6301C15.9605 16.7701 16.0005 16.1701 15.2305 15.2001L12.1805 11.3302C11.5405 10.5202 10.4905 10.5202 9.85054 11.3302L6.80054 15.2001C6.03054 16.1701 6.03054 16.8001 7.04054 17.6301L8.77054 19.1702"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.0117 11.1211V13.6511"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.1481 5.19063L9.36812 4.41061C8.89812 3.94061 8.89812 3.18065 9.36812 2.71065L10.1481 1.93062C10.6181 1.46062 11.3781 1.46062 11.8481 1.93062L12.6281 2.71065C13.0981 3.18065 13.0981 3.94061 12.6281 4.41061L11.8481 5.19063C11.3781 5.66063 10.6181 5.66063 10.1481 5.19063Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M18.45 9.8125H19.55C20.21 9.8125 20.75 10.3525 20.75 11.0125V12.1125C20.75 12.7725 20.21 13.3126 19.55 13.3126H18.45C17.79 13.3126 17.25 12.7725 17.25 12.1125V11.0125C17.25 10.3525 17.79 9.8125 18.45 9.8125Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.55 9.8125H2.45C1.79 9.8125 1.25 10.3525 1.25 11.0125V12.1125C1.25 12.7725 1.79 13.3126 2.45 13.3126H3.55C4.21 13.3126 4.75 12.7725 4.75 12.1125V11.0125C4.75 10.3525 4.21 9.8125 3.55 9.8125Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M17.5383 10.1008L12.2383 4.80078"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.46094 10.1008L9.76094 4.80078"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
