import { CustomIconProps } from "@/interface/icons.interface";

export default function SignIconPeople({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "22"}
      height={IconHeight || "22"}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.12 11.7805C11.05 11.7705 10.96 11.7705 10.88 11.7805C9.11997 11.7205 7.71997 10.2805 7.71997 8.51047C7.71997 6.70047 9.17997 5.23047 11 5.23047C12.81 5.23047 14.28 6.70047 14.28 8.51047C14.27 10.2805 12.88 11.7205 11.12 11.7805Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M17.74 18.3786C15.96 20.0086 13.6 20.9986 11 20.9986C8.40001 20.9986 6.04001 20.0086 4.26001 18.3786C4.36001 17.4386 4.96001 16.5186 6.03001 15.7986C8.77001 13.9786 13.25 13.9786 15.97 15.7986C17.04 16.5186 17.64 17.4386 17.74 18.3786Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11 21C16.5228 21 21 16.5228 21 11C21 5.47715 16.5228 1 11 1C5.47715 1 1 5.47715 1 11C1 16.5228 5.47715 21 11 21Z"
        stroke={IconColor || "#001919"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
