import { CustomIconProps } from "@/interface/icons.interface";

function NotAttendIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "14"}
      height={IconHeight || "19"}
      viewBox="0 0 14 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.2493 15.8359H9.91602"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.12435 9.05964C7.04102 9.0513 6.94102 9.0513 6.84935 9.05964C4.86602 8.99297 3.29102 7.36797 3.29102 5.36797C3.29102 3.3263 4.94102 1.66797 6.99102 1.66797C9.03268 1.66797 10.691 3.3263 10.691 5.36797C10.6827 7.36797 9.10768 8.99297 7.12435 9.05964Z"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.99023 18.176C5.47357 18.176 3.96523 17.7927 2.81523 17.026C0.798568 15.676 0.798568 13.476 2.81523 12.1344C5.1069 10.601 8.86523 10.601 11.1569 12.1344"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default NotAttendIcon;
