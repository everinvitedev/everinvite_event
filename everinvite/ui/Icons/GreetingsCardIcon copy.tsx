import { CustomIconProps } from "@/interface/icons.interface";

function GreetingsCardIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "22"}
      height={IconHeight || "18"}
      viewBox="0 0 22 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.5 1H15.5C16.12 1 16.67 1.02 17.16 1.09C19.79 1.38 20.5 2.62 20.5 6V12C20.5 15.38 19.79 16.62 17.16 16.91C16.67 16.98 16.12 17 15.5 17H6.5C5.88 17 5.33 16.98 4.84 16.91C2.21 16.62 1.5 15.38 1.5 12V6C1.5 2.62 2.21 1.38 4.84 1.09C5.33 1.02 5.88 1 6.5 1Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.5 7H16"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6 12.5H6.02H16"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.09607 7H9.10505"
        stroke={IconColor || "#001919"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.09607 7H6.10505"
        stroke={IconColor || "#001919"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default GreetingsCardIcon;
