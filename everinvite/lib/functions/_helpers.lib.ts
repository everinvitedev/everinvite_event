import { BaseApiResponse } from "@/interface/common.interface";
import events from "@/json/events/events";
import { AxiosError, AxiosResponse } from "axios";
import moment from "moment-timezone";
import { useEffect, useState } from "react";
import eventEmitter from "services/event.emitter";
import CryptoJS from "crypto-js";
import { parseGIF, decompressFrames } from "gifuct-js";
/**
 * Check if the window object exists.
 * @returns A function that checks if the window is undefined.
 */
export function checkWindow() {
  return typeof window !== "undefined";
}

export function isInServer() {
  return typeof document === "undefined";
}

export function isApple() {
  if (typeof navigator === "undefined") {
    return false;
  }
  const platformExpression = /Mac|iPhone|iPod|iPad/i;
  const agent = navigator.userAgent;
  return platformExpression.test(agent);
}

export function isAppleSafari() {
  if (typeof navigator === "undefined") {
    return false;
  }
  const rejectedExpression = /Chrome|Android|CriOS|FxiOS|EdgiOS/i;
  const expectedExpression = /Safari/i;

  const agent = navigator.userAgent;
  if (rejectedExpression.test(agent)) {
    return false;
  }
  return isApple() && expectedExpression.test(agent);
}

export const globalCatchSucess = (response: AxiosResponse<BaseApiResponse>) => {
  let message = "Something went wrong";
  if (response?.data?.message) {
    message = response?.data.message;
  }
  eventEmitter.emit(events.showNotification, {
    message,
    options: { variant: "success" }
  });
};

export const globalCatchWarning = (
  response: AxiosResponse<BaseApiResponse>
) => {
  let message = "Something went wrong";
  if (response?.data?.message) {
    message = response?.data.message;
  }

  eventEmitter.emit(events.showNotification, {
    message,
    options: { variant: "warning" }
  });
};

export const globalCatchError = (error: AxiosError<BaseApiResponse>) => {
  let message = "Something went wrong";
  if (error.response?.data?.message) {
    message = error.response?.data.message;
  }
  
  // Filter out "Sorry user not found" messages since login modal is already showing
  if (message.toLowerCase().includes("sorry user not found") || 
      message.toLowerCase().includes("user not found")) {
    return; // Don't show notification for this specific error
  }
  
  eventEmitter.emit(events.showNotification, {
    message,
    options: { variant: "error" }
  });
};

export const userGivenNumberValidationFunc = (
  event: React.KeyboardEvent<HTMLInputElement>
) => {
  const char = String.fromCharCode(event.which);
  if (!/[0-9\s\-\+]/.test(char)) {
    event.preventDefault();
  }
};

export const imageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Validate if the file is an image
    if (!file.type.startsWith("image/")) {
      reject(new Error("Invalid file type. Please select an image."));
      return;
    }

    // Validate file size (e.g., max 5 MB)
    const maxSizeInMB = 5;
    if (file.size > maxSizeInMB * 1024 * 1024) {
      reject(new Error(`File size exceeds the ${maxSizeInMB} MB limit.`));
      return;
    }

    // Create a FileReader instance
    const reader = new FileReader();

    // Define the onload handler
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to convert image to Base64."));
      }
    };

    // Define the onerror handler
    reader.onerror = () => {
      reject(new Error("An error occurred while reading the file."));
    };

    // Read the image file as a Data URL (Base64)
    reader.readAsDataURL(file);
  });
};

export const stickerDuplicateRemoverHandler = (_stickerList: any) => {
  try {
    // Validate input data
    if (!Array.isArray(_stickerList)) {
      throw new TypeError("Input data must be an array.");
    }

    // Ensure all elements are objects
    if (
      !_stickerList.every((item) => typeof item === "object" && item !== null)
    ) {
      throw new TypeError("Array must contain valid objects.");
    }

    // Ensure all objects have a 'src' property
    if (
      !_stickerList.every(
        (item) =>
          "src" in item && typeof (item as { src: unknown }).src === "string"
      )
    ) {
      throw new Error("Each object must have a 'src' property of type string.");
    }

    // Type assertion: Input is now confirmed as an array of objects with 'src' properties
    const stickerList = _stickerList as Array<{ src: string }>;

    // Remove duplicates
    const uniqueData = stickerList.filter(
      (item, index, self) => index === self.findIndex((t) => t.src === item.src)
    );

    console.log("Unique Data:", uniqueData);
    return uniqueData;
  } catch (error: any) {
    console.error("Error processing data:", error.message);
    return [];
  }
};

/**
 * Encrypts the given ID and makes it URL-friendly.
 * @param id - The ID to encrypt.
 * @returns A URL-safe encrypted string or an error message.
 */
export const encryptID = (id: string): string => {
  try {
    // Validate input ID
    if (!id || typeof id !== "string") {
      throw new Error("crypto-js : Invalid ID provided for encryption.");
    }

    // Validate secret key
    const secretKey = process.env.NEXT_APP_CRYPTO_SECRET_KEY || "";
    if (!secretKey) {
      throw new Error("crypto-js : Encryption secret key is missing.");
      return "";
    }

    // Encrypt the ID
    const encrypted = CryptoJS.AES.encrypt(id, secretKey).toString();

    // Make the encrypted string URL-friendly
    return encodeURIComponent(encrypted);
  } catch (error: any) {
    console.error("crypto-js : Error during encryption:", error.message);
    return "";
  }
};

/**
 * Decrypts a URL-friendly encrypted string back to the original ID.
 * @param encryptedToken - The URL-safe encrypted string to decrypt.
 * @returns The original ID or an error message.
 */
export const decryptID = (encryptedToken: string): string => {
  try {
    // Validate input encryptedToken
    if (!encryptedToken || typeof encryptedToken !== "string") {
      throw new Error(
        "crypto-js : Invalid encrypted token provided for decryption."
      );
    }

    // Validate secret key
    const secretKey = process.env.NEXT_APP_CRYPTO_SECRET_KEY || "";
    if (!secretKey) {
      throw new Error("crypto-js : Decryption secret key is missing.");
    }

    // Decode the URL-friendly string
    const decodedToken = decodeURIComponent(encryptedToken);

    // Decrypt the token
    const bytes = CryptoJS.AES.decrypt(decodedToken, secretKey);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);

    // Validate decryption result
    if (!originalText) {
      throw new Error(
        "crypto-js : Failed to decrypt the token. Possible data corruption."
      );
    }

    return originalText;
  } catch (error: any) {
    console.error("crypto-js : Error during decryption:", error.message);
    return "";
  }
};

export const generateUniqueIdHandler = (existingIds: string[]): string => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let newId: string;

  do {
    newId = Array.from({ length: 4 }, () =>
      characters.charAt(Math.floor(Math.random() * characters.length))
    ).join("");
  } while (existingIds.includes(newId));

  return newId;
};

export const handleKeyPress = (
  event: React.KeyboardEvent<HTMLInputElement>
) => {
  const char = String.fromCharCode(event.which);
  if (!/[0-9\s\-\+]/.test(char)) {
    event.preventDefault();
  }
};

export const handlePhonePaste = (
  event: React.ClipboardEvent<HTMLInputElement>
) => {
  const pasteData = event.clipboardData.getData("text");
  if (!/[0-9\s\-\+]/.test(pasteData)) {
    event.preventDefault();
  }
};

export const getRandomHexColor = (): string => {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${hex}`;
};

export const getStatusWithTimezone = (
  dateTime: string,
  timeZone: string
): "closed" | "active" | "invalid timezone" => {
  if (!moment.tz.zone(timeZone)) {
    return "invalid timezone"; // Validate the provided timezone
  }

  const providedDate = moment.tz(dateTime, timeZone);
  const currentDate = moment.tz(timeZone); // Get current time in the same timezone

  return providedDate.isBefore(currentDate) ? "closed" : "active";
};

interface GifToSpriteResult {
  error?: string;
  dataUrl?: string;
  frameWidth?: number;
  framesLength?: number;
  delay?: number;
}
/**
 * gifToSprite "async"
 * @param {string | File} gif can be a URL, dataURL or an "input File"
 * @param {number} [maxWidth] Optional, scale to maximum width
 * @param {number} [maxHeight] Optional, scale to maximum height
 * @param {number} [maxDuration] Optional, in milliseconds reduce the gif frames to a maximum duration, ex: 2000 for 2 seconds
 * @returns {Promise<GifToSpriteResult>} Object containing the sprite sheet data or an error
 */
export const gifToSprite = async (
  gif: string | File | any,
  maxWidth?: number,
  maxHeight?: number,
  maxDuration?: number
): Promise<GifToSpriteResult> => {
  let arrayBuffer: ArrayBuffer;
  let error: string | undefined;
  let frames;

  try {
    if (gif instanceof File) {
      arrayBuffer = await new Promise<ArrayBuffer>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as ArrayBuffer);
        reader.onerror = () => reject(reader.error);
        reader.readAsArrayBuffer(gif);
      });
    } else {
      arrayBuffer = await fetch(gif).then((resp) => resp.arrayBuffer());
    }
  } catch (err) {
    return { error: (err as Error).message };
  }

  try {
    frames = decompressFrames(parseGIF(arrayBuffer), true);
    if (!frames || frames.length === 0) throw new Error("No_frame_error");
  } catch (err) {
    return { error: (err as Error).message };
  }

  const dataCanvas = document.createElement("canvas");
  const dataCtx = dataCanvas.getContext("2d");
  const frameCanvas = document.createElement("canvas");
  const frameCtx = frameCanvas.getContext("2d");
  const spriteCanvas = document.createElement("canvas");
  const spriteCtx = spriteCanvas.getContext("2d");

  if (!dataCtx || !frameCtx || !spriteCtx) {
    return { error: "Canvas context is not supported" };
  }

  let [width, height, delay] = [
    frames[0].dims.width,
    frames[0].dims.height,
    frames.reduce((acc, cur) => (!acc ? cur.delay : acc), 0)
  ];

  const duration = frames.length * delay;
  maxDuration = maxDuration || duration;
  if (duration > maxDuration) frames.splice(Math.ceil(maxDuration / delay));

  maxWidth = maxWidth || width;
  maxHeight = maxHeight || height;
  const scale = Math.min(maxWidth / width, maxHeight / height);
  width = width * scale;
  height = height * scale;

  frameCanvas.width = width;
  frameCanvas.height = height;
  spriteCanvas.width = width * frames.length;
  spriteCanvas.height = height;

  frames.forEach((frame, i) => {
    const frameImageData = dataCtx.createImageData(
      frame.dims.width,
      frame.dims.height
    );
    frameImageData.data.set(frame.patch);
    dataCanvas.width = frame.dims.width;
    dataCanvas.height = frame.dims.height;
    dataCtx.putImageData(frameImageData, 0, 0);

    if (frame.disposalType === 2) frameCtx.clearRect(0, 0, width, height);
    frameCtx.drawImage(
      dataCanvas,
      frame.dims.left * scale,
      frame.dims.top * scale,
      frame.dims.width * scale,
      frame.dims.height * scale
    );

    spriteCtx.drawImage(frameCanvas, width * i, 0);
  });

  const dataUrl = spriteCanvas.toDataURL();

  dataCanvas.remove();
  frameCanvas.remove();
  spriteCanvas.remove();

  return {
    dataUrl,
    frameWidth: width,
    framesLength: frames.length,
    delay
  };
};

