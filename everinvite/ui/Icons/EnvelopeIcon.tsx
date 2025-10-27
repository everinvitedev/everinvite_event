/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function EnvelopeIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "23"}
      height={IconHeight || "19"}
      viewBox="0 0 23 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.5 18H6.5C3.5 18 1.5 16.5 1.5 13V6C1.5 2.5 3.5 1 6.5 1H16.5C19.5 1 21.5 2.5 21.5 6V13C21.5 16.5 19.5 18 16.5 18Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M16.5 6.5L13.37 9C12.34 9.82 10.65 9.82 9.62 9L6.5 6.5"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
