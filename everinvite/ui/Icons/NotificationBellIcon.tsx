import { CustomIconProps } from "@/interface/icons.interface";

export default function NotificationBellIcon({
  IconColor,
  IconHeight,
  IconWidth
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "18"}
      height={IconHeight || "22"}
      viewBox="0 0 18 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.01862 1.91016C5.70862 1.91016 3.01862 4.60016 3.01862 7.91016V10.8002C3.01862 11.4102 2.75862 12.3402 2.44862 12.8602L1.29862 14.7702C0.588623 15.9502 1.07862 17.2602 2.37862 17.7002C6.68862 19.1402 11.3386 19.1402 15.6486 17.7002C16.8586 17.3002 17.3886 15.8702 16.7286 14.7702L15.5786 12.8602C15.2786 12.3402 15.0186 11.4102 15.0186 10.8002V7.91016C15.0186 4.61016 12.3186 1.91016 9.01862 1.91016Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
      <path
        d="M10.868 2.20141C10.558 2.11141 10.238 2.04141 9.90797 2.00141C8.94797 1.88141 8.02797 1.95141 7.16797 2.20141C7.45797 1.46141 8.17797 0.941406 9.01797 0.941406C9.85797 0.941406 10.578 1.46141 10.868 2.20141Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.0195 18.0625C12.0195 19.7125 10.6695 21.0625 9.01953 21.0625C8.19953 21.0625 7.43953 20.7225 6.89953 20.1825C6.35953 19.6425 6.01953 18.8825 6.01953 18.0625"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-miterlimit="10"
      />
    </svg>
  );
}
