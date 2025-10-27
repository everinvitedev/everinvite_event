import { CustomIconProps } from "@/interface/icons.interface";

export default function CalendarIconNew({
  IconWidth,
  IconHeight,
  IconColor
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "20"}
      height={IconHeight || "22"}
      viewBox="0 0 20 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.54688 1V4"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.3125 1V4"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2.17188 8.08984H18.685"
        stroke="#919B9B"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M1.6875 12.01V7.5C1.6875 4.5 3.14454 2.5 6.5443 2.5H14.3152C17.7149 2.5 19.172 4.5 19.172 7.5V16C19.172 19 17.7149 21 14.3152 21H6.5443C3.14454 21 1.6875 19 1.6875 16"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.4257 12.6992H10.4344"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.82409 12.6992H6.83282"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.82409 15.6992H6.83282"
        stroke={IconColor || "#919B9B"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
