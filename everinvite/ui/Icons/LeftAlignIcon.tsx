import { CustomIconProps } from "@/interface/icons.interface";

export default function LeftAlignIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "16"}
      height={IconHeight || "13"}
      viewBox="0 0 16 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.851562 1.18324C0.851562 0.693713 1.2484 0.296875 1.73793 0.296875H14.147C14.6366 0.296875 15.0334 0.693713 15.0334 1.18324C15.0334 1.67276 14.6366 2.0696 14.147 2.0696H1.73793C1.2484 2.0696 0.851562 1.67276 0.851562 1.18324Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.851562 4.73011C0.851562 4.24059 1.2484 3.84375 1.73793 3.84375H7.05611C7.54563 3.84375 7.94247 4.24059 7.94247 4.73011C7.94247 5.21963 7.54563 5.61648 7.05611 5.61648H1.73793C1.2484 5.61648 0.851562 5.21963 0.851562 4.73011Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.851562 8.27699C0.851562 7.78747 1.2484 7.39062 1.73793 7.39062H14.147C14.6366 7.39062 15.0334 7.78747 15.0334 8.27699C15.0334 8.76651 14.6366 9.16335 14.147 9.16335H1.73793C1.2484 9.16335 0.851562 8.76651 0.851562 8.27699Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.851562 11.82C0.851562 11.3304 1.2484 10.9336 1.73793 10.9336H7.05611C7.54563 10.9336 7.94247 11.3304 7.94247 11.82C7.94247 12.3095 7.54563 12.7063 7.05611 12.7063H1.73793C1.2484 12.7063 0.851562 12.3095 0.851562 11.82Z"
        fill={IconColor || "#001919"}
      />
    </svg>
  );
}
