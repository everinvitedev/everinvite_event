// utils/BodyStyleHandler.ts

export const BodyStyleHandler = () => {
  const isActive = document.body.style.overflow === "hidden";

  if (!isActive) {
    document.body.style.overflow = "hidden";
    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = `${scrollBarWidth}px`;
  } else {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }
};
