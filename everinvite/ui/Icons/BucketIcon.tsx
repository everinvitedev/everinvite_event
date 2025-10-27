/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function BucketIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "23"}
      height={IconHeight || "23"}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.44127 16.4308L5.61125 13.6008C4.67125 12.6608 4.67125 11.7108 5.61125 10.7708L10.3313 6.05078L15.5213 11.2408C15.7813 11.5008 15.7813 11.9208 15.5213 12.1808L11.2713 16.4308C10.3313 17.3708 9.38127 17.3708 8.44127 16.4308Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.38281 5.10156L10.3328 6.04156"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.94141 12.1418L15.6314 11.6719"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M16.8022 14.3125C16.8022 14.3125 15.4922 15.7324 15.4922 16.6024C15.4922 17.3224 16.0822 17.9125 16.8022 17.9125C17.5222 17.9125 18.1122 17.3224 18.1122 16.6024C18.1022 15.7324 16.8022 14.3125 16.8022 14.3125Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M21.5 14.5V8.5C21.5 3.5 19.5 1.5 14.5 1.5H8.5C3.5 1.5 1.5 3.5 1.5 8.5V14.5C1.5 19.5 3.5 21.5 8.5 21.5H14.5C19.5 21.5 21.5 19.5 21.5 14.5Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
