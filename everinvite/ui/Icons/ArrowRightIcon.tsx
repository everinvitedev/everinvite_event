import { CustomIconProps } from "@/interface/icons.interface";

function ArrowRightIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "16"}
      height={IconHeight || "12"}
      viewBox="0 0 16 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.0253 11.6849C9.86693 11.6849 9.70859 11.6266 9.58359 11.5016C9.34193 11.2599 9.34193 10.8599 9.58359 10.6182L14.2003 6.00156L9.58359 1.3849C9.34193 1.14323 9.34193 0.743229 9.58359 0.501562C9.82526 0.259896 10.2253 0.259896 10.4669 0.501562L15.5253 5.5599C15.7669 5.80156 15.7669 6.20156 15.5253 6.44323L10.4669 11.5016C10.3419 11.6266 10.1836 11.6849 10.0253 11.6849Z"
        fill={IconColor || "#198C8C"}
      />
      <path
        d="M14.941 6.625H0.916016C0.574349 6.625 0.291016 6.34167 0.291016 6C0.291016 5.65833 0.574349 5.375 0.916016 5.375H14.941C15.2827 5.375 15.566 5.65833 15.566 6C15.566 6.34167 15.2827 6.625 14.941 6.625Z"
        fill={IconColor || "#198C8C"}
      />
    </svg>
  );
}

export default ArrowRightIcon;
