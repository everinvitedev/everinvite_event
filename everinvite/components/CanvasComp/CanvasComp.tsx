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
  const { greetingCard, activeCardStep, activeCardCustomizationStep }: any =
    useAppSelector((s) => s.cardsSlice);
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
  const [isResizing, setIsResizing] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [resizeDirection, setResizeDirection] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 100, height: 100 });
  const [rotation, setRotation] = useState(0);
  const dragRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !isResizing && !isRotating) {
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

          setPosition({ x: newX, y: newY });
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
                    ...greetingCard?.cardDetails?.initial?.envelope_stickers
                      ?.style,
                    transform: `translate(${newX}px, ${newY}px) rotate(${rotation}deg)`
                  }
                }
              }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setGreetingCardsDetails(updatedPayload));
        }
      }

      if (isResizing) {
        const rect = dragRef.current!.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;

        let newWidth = size.width;
        let newHeight = size.height;

        // Handle resizing from corners considering rotation
        if (resizeDirection.includes("right")) {
          newWidth = Math.max(50, offsetX);
        }
        if (resizeDirection.includes("left")) {
          newWidth = Math.max(50, size.width - offsetX);
          setPosition((prev) => ({
            ...prev,
            x: prev.x + (size.width - newWidth)
          }));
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
                    ...greetingCard?.cardDetails?.initial?.envelope_stickers
                      ?.style,
                    transform: `translate(${
                      position.x + (size.width - newWidth)
                    }px, ${position.y}px) rotate(${rotation}deg)`
                  }
                }
              }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setGreetingCardsDetails(updatedPayload));
        }
        if (resizeDirection.includes("bottom")) {
          newHeight = Math.max(50, offsetY);
        }
        if (resizeDirection.includes("top")) {
          newHeight = Math.max(50, size.height - offsetY);
          setPosition((prev) => ({
            ...prev,
            y: prev.y + (size.height - newHeight)
          }));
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
                    ...greetingCard?.cardDetails?.initial?.envelope_stickers
                      ?.style,
                    transform: `translate(${position.x}px, ${
                      position.y + (size.height - newHeight)
                    }px) rotate(${rotation}deg)`
                  }
                }
              }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setGreetingCardsDetails(updatedPayload));
        }

        setSize({ width: newWidth, height: newHeight });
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
                  ...greetingCard?.cardDetails?.initial?.envelope_stickers
                    ?.style,
                  width: newWidth,
                  height: newHeight
                  // width: `${newWidth}px`,
                  // height: `${newHeight}px`
                }
              }
            }
          }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setGreetingCardsDetails(updatedPayload));
      }

      if (isRotating) {
        const rect = dragRef.current!.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle =
          Math.atan2(e.clientY - centerY, e.clientX - centerX) *
          (180 / Math.PI);
        setRotation(angle);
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
                  ...greetingCard?.cardDetails?.initial?.envelope_stickers
                    ?.style,
                  transform: `translate(${position.x}px, ${position.y}px) rotate(${angle}deg)`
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
      setIsResizing(false);
      setIsRotating(false);
    };

    if (isDragging || isResizing || isRotating) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, isRotating, resizeDirection, size]);

  const handleMouseDown = () => {
    if (
      activeCardStep.name === "customization" &&
      activeCardCustomizationStep == "stickers" &&
      !isResizing &&
      !isRotating
    ) {
      setIsDragging(true);
    }
  };

  const handleResizeMouseDown = (direction: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
  };

  const handleRotateMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRotating(true);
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
            // style={{
            //   ...envelope_stickers?.style,
            //   width: `${envelope_stickers?.style?.width}px`,
            //   height: `${envelope_stickers?.style?.height}px`
            // }}
            style={{
              position: "absolute",
              zIndex: 5,
              // transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg)`,
              // width: `100px`,
              // height: `100px`,
              // border: "1px solid black",
              padding: "10px",
              backgroundColor: "transparent",
              transformOrigin: "center center",
              bottom: 20,
              left: 10
            }}
          >
            {/* Overlay on Image */}
            {false && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "transparent", // transparent overlay
                  zIndex: 3 // Make sure overlay is above the image but below resize handles
                }}
              ></div>
            )}

            {/* Resize Handles */}
            {false &&
              activeCardStep.name === "customization" &&
              activeCardCustomizationStep == "stickers" &&
              ["top-left", "top-right", "bottom-left", "bottom-right"].map(
                (corner) => (
                  <span
                    key={corner}
                    onMouseDown={(e) => handleResizeMouseDown(corner, e)}
                    style={{
                      position: "absolute",
                      backgroundColor: "black",
                      cursor: `${
                        corner.includes("left") ? "nwse" : "nesw"
                      }-resize`,
                      width: "10px",
                      height: "10px",
                      zIndex: 9999,
                      ...(corner === "top-left" && {
                        top: "-5px",
                        left: "-5px"
                      }),
                      ...(corner === "top-right" && {
                        top: "-5px",
                        right: "-5px"
                      }),
                      ...(corner === "bottom-left" && {
                        bottom: "-5px",
                        left: "-5px"
                      }),
                      ...(corner === "bottom-right" && {
                        bottom: "-5px",
                        right: "-5px"
                      })
                    }}
                  ></span>
                )
              )}
            {/* Rotate Handle */}
            {false &&
              activeCardStep.name === "customization" &&
              activeCardCustomizationStep == "stickers" && (
                <span
                  onMouseDown={handleRotateMouseDown}
                  style={{
                    position: "absolute",
                    backgroundColor: "red",
                    cursor: "grab",
                    width: "10px",
                    height: "10px",
                    top: "-20px",
                    right: "50%",
                    transform: "translateX(50%)",
                    zIndex: 9999
                  }}
                ></span>
              )}

            {/* Image */}
            <img
              src={envelope_stickers?.sticker}
              alt=""
              width={100}
              height={100}
              // width={envelope_stickers?.style?.width || size.width}
              // height={envelope_stickers?.style?.height || size.height}
              // style={{ zIndex: 2, objectFit: "cover" }}
            />
          </div>
        )}
      </Box>
      <Box className="cab_sub_box">
        <Image src={envelope_stamp} alt="" width={82} height={52} />
      </Box>
      <Box className="canvas_bg">
        <Image src={assest.canvas_back_img} alt="" width={456} height={612} />
      </Box>
    </CanvasCompStyled>
  );
};

export default CanvasComp;
