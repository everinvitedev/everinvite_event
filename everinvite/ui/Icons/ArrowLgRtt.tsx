import { CustomIconProps } from "@/interface/icons.interface";

function ArrowLgRtt({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "10"}
      height={IconHeight || "16"}
      viewBox="0 0 10 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.44542 8.62432L2.32522 15.7444C2.16054 15.9092 1.9407 16 1.7063 16C1.47189 16 1.25206 15.9092 1.08738 15.7444L0.563023 15.2202C0.221823 14.8786 0.221823 14.3234 0.563023 13.9823L6.54203 8.00332L0.556389 2.01768C0.391707 1.85286 0.300781 1.63316 0.300781 1.39888C0.300781 1.16435 0.391707 0.944643 0.556389 0.779701L1.08074 0.255608C1.24555 0.0907963 1.46526 7.19104e-07 1.69966 7.19104e-07C1.93407 7.19104e-07 2.1539 0.0907963 2.31859 0.255608L9.44542 7.38218C9.61049 7.54752 9.70116 7.76826 9.70064 8.00293C9.70116 8.2385 9.61049 8.45912 9.44542 8.62432Z"
        fill={IconColor || "white"}
      />
    </svg>
  );
}

export default ArrowLgRtt;
