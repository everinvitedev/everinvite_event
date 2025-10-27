import { CustomIconProps } from "@/interface/icons.interface";

function DropDownIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.2802 6.08984L8.93355 10.4365C8.42021 10.9498 7.58022 10.9498 7.06688 10.4365L2.72021 6.08984"
        stroke="#001919"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default DropDownIcon;
