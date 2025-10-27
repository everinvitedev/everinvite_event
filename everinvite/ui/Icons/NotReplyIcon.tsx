import { CustomIconProps } from "@/interface/icons.interface";

function NotReplyIcon({ IconColor, IconWidth, IconHeight }: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "18"}
      height={IconHeight || "20"}
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.00065 10.0013C10.3018 10.0013 12.1673 8.13582 12.1673 5.83464C12.1673 3.53345 10.3018 1.66797 8.00065 1.66797C5.69946 1.66797 3.83398 3.53345 3.83398 5.83464C3.83398 8.13582 5.69946 10.0013 8.00065 10.0013Z"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M0.841797 18.3333C0.841797 15.1083 4.05013 12.5 8.00013 12.5C8.80013 12.5 9.57514 12.6083 10.3001 12.8083"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M16.3327 15.0013C16.3327 15.268 16.2994 15.5263 16.2327 15.7763C16.1577 16.1096 16.0244 16.4346 15.8494 16.718C15.2744 17.6846 14.216 18.3346 12.9993 18.3346C12.141 18.3346 11.366 18.0096 10.7827 17.4763C10.5327 17.2596 10.316 17.0013 10.1493 16.718C9.841 16.218 9.66602 15.6263 9.66602 15.0013C9.66602 14.1013 10.0244 13.2763 10.6077 12.6763C11.216 12.0513 12.066 11.668 12.9993 11.668C13.9827 11.668 14.8743 12.093 15.4743 12.7763C16.0077 13.368 16.3327 14.1513 16.3327 15.0013Z"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M13.8579 14.1172L12.0996 15.8755"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.1172 14.1328L13.8839 15.8911"
        stroke={IconColor || "#198C8C"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default NotReplyIcon;
