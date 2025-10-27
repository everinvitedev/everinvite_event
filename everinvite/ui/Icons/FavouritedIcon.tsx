import { CustomIconProps } from "@/interface/icons.interface";

const FavouritedIcon: React.FC<CustomIconProps> = ({
  IconColor,
  IconHeight,
  IconWidth
}) => {
  return (
    <svg
      width={IconWidth || "14"}
      height={IconHeight || "12"}
      viewBox="0 0 14 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.434 11.9393C7.196 12.0202 6.804 12.0202 6.566 11.9393C4.536 11.2719 0 8.48764 0 3.76854C0 1.68539 1.743 0 3.892 0C5.166 0 6.293 0.593259 7 1.51011C7.707 0.593259 8.841 0 10.108 0C12.257 0 14 1.68539 14 3.76854C14 8.48764 9.464 11.2719 7.434 11.9393Z"
        fill={IconColor || "#198C8C"}
      />
    </svg>
  );
};

export default FavouritedIcon;
