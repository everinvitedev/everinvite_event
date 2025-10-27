/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function BatchIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "15"}
      height={IconHeight || "23"}
      viewBox="0 0 15 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.5 14.5C11.2279 14.5 14.25 11.5899 14.25 8C14.25 4.41015 11.2279 1.5 7.5 1.5C3.77208 1.5 0.75 4.41015 0.75 8C0.75 11.5899 3.77208 14.5 7.5 14.5Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.0217 13.0198L3.01172 20.3998C3.01172 21.2998 3.64172 21.7398 4.42172 21.3698L7.10172 20.0999C7.32172 19.9899 7.69171 19.9899 7.91171 20.0999L10.6017 21.3698C11.3717 21.7298 12.0117 21.2998 12.0117 20.3998V12.8398"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
