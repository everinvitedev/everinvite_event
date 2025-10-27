import { CustomIconProps } from "@/interface/icons.interface";

function AttendIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "15"}
      height={IconHeight || "19"}
      viewBox="0 0 15 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.4442 16.25H9.88867"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.666 17.9193V14.5859"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.80963 9.05964C7.72074 9.0513 7.61407 9.0513 7.51629 9.05964C5.40074 8.99297 3.72074 7.36797 3.72074 5.36797C3.71185 3.3263 5.48074 1.66797 7.65851 1.66797C9.83629 1.66797 11.6052 3.3263 11.6052 5.36797C11.6052 7.36797 9.91629 8.99297 7.80963 9.05964Z"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.65651 18.176C6.03873 18.176 4.42984 17.7927 3.20318 17.026C1.05207 15.676 1.05207 13.476 3.20318 12.1344C5.64762 10.601 9.65651 10.601 12.101 12.1344"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default AttendIcon;
