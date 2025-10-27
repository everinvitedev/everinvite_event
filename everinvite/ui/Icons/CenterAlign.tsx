import { CustomIconProps } from "@/interface/icons.interface";

export default function CenterAlign({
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
        d="M0.363281 1.18324C0.363281 0.693713 0.76012 0.296875 1.24964 0.296875H13.6587C14.1483 0.296875 14.5451 0.693713 14.5451 1.18324C14.5451 1.67276 14.1483 2.0696 13.6587 2.0696H1.24964C0.76012 2.0696 0.363281 1.67276 0.363281 1.18324Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M3.90625 4.73011C3.90625 4.24059 4.30309 3.84375 4.79261 3.84375H10.1108C10.6003 3.84375 10.9972 4.24059 10.9972 4.73011C10.9972 5.21963 10.6003 5.61648 10.1108 5.61648H4.79261C4.30309 5.61648 3.90625 5.21963 3.90625 4.73011Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.363281 8.27699C0.363281 7.78747 0.76012 7.39062 1.24964 7.39062H13.6587C14.1483 7.39062 14.5451 7.78747 14.5451 8.27699C14.5451 8.76651 14.1483 9.16335 13.6587 9.16335H1.24964C0.76012 9.16335 0.363281 8.76651 0.363281 8.27699Z"
        fill={IconColor || "#001919"}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M3.90625 11.82C3.90625 11.3304 4.30309 10.9336 4.79261 10.9336H10.1108C10.6003 10.9336 10.9972 11.3304 10.9972 11.82C10.9972 12.3095 10.6003 12.7063 10.1108 12.7063H4.79261C4.30309 12.7063 3.90625 12.3095 3.90625 11.82Z"
        fill={IconColor || "#001919"}
      />
    </svg>
  );
}
