/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function EmojiIcon({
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
        d="M8.5 21.5H14.5C19.5 21.5 21.5 19.5 21.5 14.5V8.5C21.5 3.5 19.5 1.5 14.5 1.5H8.5C3.5 1.5 1.5 3.5 1.5 8.5V14.5C1.5 19.5 3.5 21.5 8.5 21.5Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.5 7.75C7.5 8.75 9.13 8.75 10.14 7.75"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.8594 7.75C13.8594 8.75 15.4894 8.75 16.4994 7.75"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.9 12.5H15.1C15.6 12.5 16 12.9 16 13.4C16 15.89 13.99 17.9 11.5 17.9C9.01 17.9 7 15.89 7 13.4C7 12.9 7.4 12.5 7.9 12.5Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
