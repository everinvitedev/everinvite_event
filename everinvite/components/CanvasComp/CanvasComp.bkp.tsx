
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/cardsSlice";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";

const CanvasComp = () => {
  const dispatch = useDispatch();
  const { greetingCard, activeCardStep }: any = useAppSelector(
    (s) => s.cardsSlice
  );
  const { envelope_stamp, envelope_stickers, envelope_color } = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.cardDetails &&
      !!greetingCard?.cardDetails.initial
    ) {
      const { envelope_stamp, envelope_stickers, envelope_color } =
        greetingCard?.cardDetails.initial || {};
      return {
        envelope_stamp,
        envelope_stickers,
        envelope_color
      };
    } else {
      return {
        envelope_stamp: "",
        envelope_stickers: {},
        envelope_color: ""
      };
    }
  }, [greetingCard]);

  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const container = containerRef.current?.getBoundingClientRect();
      const draggable = dragRef.current?.getBoundingClientRect();

      if (container && draggable) {
        const newX = Math.max(
          0,
          Math.min(
            e.clientX - container.left - draggable.width / 2,
            container.width - draggable.width
          )
        );
        const newY = Math.max(
          0,
          Math.min(
            e.clientY - container.top - draggable.height / 2,
            container.height - draggable.height
          )
        );

        // setPosition({ x: newX, y: newY });
        const updatedPayload = {
          ...greetingCard,
          cardDetails: {
            ...greetingCard?.cardDetails,
            initial: {
              ...greetingCard?.cardDetails?.initial,
              envelope_stickers: {
                sticker:
                  greetingCard?.cardDetails?.initial?.envelope_stickers
                    ?.sticker,
                style: {
                  position: "absolute",
                  zIndex: 5,
                  transform: `translate(${newX}px, ${newY}px)`
                  // top: 10,
                  // left: 10,
                  // transform: 0
                }
              }
            }
          }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setGreetingCardsDetails(updatedPayload));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = () => {
    if (activeCardStep.name == "customization") {
      setIsDragging(true);
    }
  };

  return (
    <CanvasCompStyled className="canvasEaselStyld">
      <Box
        className="canvas_easel"
        style={{ backgroundColor: envelope_color }}
        ref={containerRef}
      >
        {!!envelope_stickers?.sticker && (
          <div
            onMouseDown={handleMouseDown}
            ref={dragRef}
            style={{
              ...envelope_stickers?.style,
              ...(activeCardStep.name == "customization"
                ? {
                    border: "1px solid black",
                    padding: "10px",
                    backgroundColor: "transparent",
                    width: "100px",
                    height: "100px"
                  }
                : {})
            }}
          >
            {activeCardStep.name == "customization" && (
              <>
                <span
                  style={{
                    // display: "none",
                    position: "absolute",
                    backgroundColor: "black",
                    cursor: "nwse-resize",
                    width: "10px",
                    height: "10px",
                    zIndex: 9999,
                    top: "-5px",
                    left: "-5px"
                  }}
                ></span>
                <span
                  style={{
                    // display: "none",
                    position: "absolute",
                    backgroundColor: "black",
                    cursor: "nwse-resize",
                    width: "10px",
                    height: "10px",
                    zIndex: 9999,
                    top: "-5px",
                    right: "-5px"
                  }}
                ></span>
                <span
                  style={{
                    // display: "none",
                    position: "absolute",
                    backgroundColor: "black",
                    cursor: "nwse-resize",
                    width: "10px",
                    height: "10px",
                    zIndex: 9999,
                    bottom: "-5px",
                    left: "-5px"
                  }}
                ></span>
                <span
                  style={{
                    // display: "none",
                    position: "absolute",
                    backgroundColor: "black",
                    cursor: "nwse-resize",
                    width: "10px",
                    height: "10px",
                    zIndex: 9999,
                    bottom: "-5px",
                    right: "-5px"
                  }}
                ></span>
              </>
            )}
            <Image
              src={envelope_stickers?.sticker}
              alt=""
              width={82}
              height={52}
              style={{ zIndex: 2 }}
            />
          </div>
        )}
      </Box>
      <Box className="cab_sub_box">
        <Image src={envelope_stamp} alt="" width={82} height={52} />
        {/* <Image src={assest.stamp_two_17} alt="" width={82} height={52} /> */}
      </Box>
      <Box className="canvas_bg">
        <Image src={assest.canvas_back_img} alt="" width={456} height={612} />
      </Box>
    </CanvasCompStyled>
  );
};

export default CanvasComp;
