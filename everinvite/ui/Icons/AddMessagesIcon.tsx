/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function AddMessagesIcon({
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
        d="M21 7V12C21 16 19 18 15 18H14.5C14.19 18 13.89 18.15 13.7 18.4L12.2 20.4C11.54 21.28 10.46 21.28 9.8 20.4L8.3 18.4C8.14 18.18 7.77 18 7.5 18H7C3 18 1 17 1 12V7C1 3 3 1 7 1H11"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.1997 3.62154C13.8697 2.63154 14.2597 1.41154 15.3397 1.07154C15.8997 0.901545 16.5997 1.04154 16.9997 1.57154C17.3797 1.02154 18.0997 0.901545 18.6597 1.07154C19.7397 1.40154 20.1297 2.63154 19.7997 3.62154C19.2897 5.19154 17.4997 6.00154 16.9997 6.00154C16.4997 6.00154 14.7297 5.20154 14.1997 3.62154Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.9945 10H15.0035"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.9945 10H11.0035"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.99451 10H7.00349"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
