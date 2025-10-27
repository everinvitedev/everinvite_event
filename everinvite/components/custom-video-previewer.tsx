import assest from "@/json/assest";
import { memo, useState } from "react";

const CustomVideoPreviewer = ({
  src,
  alt,
  width,
  height,
  page = "",
  isStatic = false,
  className = ""
}: {
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  page?: string;
  isStatic?: boolean;
  className?: string;
}) => {
  const [isLoading, setIsLoading] = useState(true);

  const videoFolderList: Record<string, string> = {
    about_us: "/uploads/aboutUs",
    landing: "/uploads/category",
    categorical_pages: "/uploads/card_template",
    card_template: "/uploads/card_template"
  };

  const imagePath = `${process.env.NEXT_APP_BASE_URL}${
    videoFolderList[page || ""] || ""
  }/${src}`;

  const handleVideoLoaded = () => {
    setIsLoading(false);
  };

  return (
    <div style={{ position: "relative", height: "100%" }} className={className}>
      {isLoading && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              color: "#fff",
              zIndex: 1,
              fontSize: "26px"
            }}
          >
            Loading...
          </div>
        </>
      )}
      <video
        src={isStatic ? src : imagePath || ""}
        autoPlay
        loop
        muted
        playsInline
        poster={assest.noImgCard}
        width={width}
        height={height}
        onCanPlay={handleVideoLoaded}
        style={isLoading ? { opacity: 0 } : { opacity: 1 }}
      />
    </div>
  );
};

export default memo(CustomVideoPreviewer);
