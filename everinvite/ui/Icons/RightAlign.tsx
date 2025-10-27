import { CustomIconProps } from "@/interface/icons.interface";

export default function RightAlign({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "15"}
      height={IconHeight || "13"}
      viewBox="0 0 15 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.546875 1.18324C0.546875 0.693713 0.943713 0.296875 1.43324 0.296875H13.8423C14.3319 0.296875 14.7287 0.693713 14.7287 1.18324C14.7287 1.67276 14.3319 2.0696 13.8423 2.0696H1.43324C0.943713 2.0696 0.546875 1.67276 0.546875 1.18324Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.63672 4.73011C7.63672 4.24059 8.03356 3.84375 8.52308 3.84375H13.8413C14.3308 3.84375 14.7276 4.24059 14.7276 4.73011C14.7276 5.21963 14.3308 5.61648 13.8413 5.61648H8.52308C8.03356 5.61648 7.63672 5.21963 7.63672 4.73011Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.546875 8.27699C0.546875 7.78747 0.943713 7.39062 1.43324 7.39062H13.8423C14.3319 7.39062 14.7287 7.78747 14.7287 8.27699C14.7287 8.76651 14.3319 9.16335 13.8423 9.16335H1.43324C0.943713 9.16335 0.546875 8.76651 0.546875 8.27699Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.63672 11.82C7.63672 11.3304 8.03356 10.9336 8.52308 10.9336H13.8413C14.3308 10.9336 14.7276 11.3304 14.7276 11.82C14.7276 12.3095 14.3308 12.7063 13.8413 12.7063H8.52308C8.03356 12.7063 7.63672 12.3095 7.63672 11.82Z"
        fill={IconColor || "#001919"}
      />
    </svg>
  );
}
