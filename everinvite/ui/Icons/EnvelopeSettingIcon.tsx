/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function EnvelopeSettingIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "23"}
      height={IconHeight || "21"}
      viewBox="0 0 23 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.5 10.5V14.5C21.5 18 19.5 19.5 16.5 19.5H6.5C3.5 19.5 1.5 18 1.5 14.5V7.5C1.5 4 3.5 2.5 6.5 2.5H11.5"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.5 8L9.63 10.5C10.66 11.32 12.35 11.32 13.38 10.5"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M18.9812 1.82141L19.2612 2.3914C19.4012 2.6714 19.7512 2.9314 20.0612 2.9914L20.4412 3.0514C21.5812 3.2414 21.8512 4.0814 21.0312 4.9114L20.6812 5.26139C20.4512 5.50139 20.3212 5.9614 20.3912 6.2814L20.4412 6.4914C20.7512 7.8714 20.0212 8.40139 18.8212 7.68139L18.5612 7.5314C18.2512 7.3514 17.7512 7.3514 17.4412 7.5314L17.1812 7.68139C15.9712 8.41139 15.2412 7.8714 15.5612 6.4914L15.6112 6.2814C15.6812 5.9614 15.5512 5.50139 15.3212 5.26139L14.9712 4.9114C14.1512 4.0814 14.4212 3.2414 15.5612 3.0514L15.9412 2.9914C16.2412 2.9414 16.6012 2.6714 16.7412 2.3914L17.0212 1.82141C17.5612 0.731406 18.4412 0.731406 18.9812 1.82141Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
