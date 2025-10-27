import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import React, { memo, useEffect, useRef, useState } from "react";

const CardExpiryDateInputHandler = ({
  getErrorMsg,
  getExpiryDate,
  customClass = ""
}: any) => {
  const [expiryDate, setExpiryDate] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Backspace" && expiryDate.endsWith("/")) {
      e.preventDefault();
      setExpiryDate(expiryDate.slice(0, -1));
    }
  };

  const formatExpiryDate = (input: string): string => {
    const cleaned = input.replace(/[^\d]/g, "");
    let formatted = cleaned;

    if (cleaned.length >= 2) {
      formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }

    return formatted;
  };

  const validateExpiryDate = (date: string): boolean => {
    if (!/^\d{2}\/\d{2}$/.test(date)) {
      setError("Please enter a valid date in MM/YY format");
      return false;
    }

    const [month, year] = date.split("/");
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    const expiryMonth = parseInt(month, 10);
    const expiryYear = parseInt(year, 10);

    if (expiryMonth < 1 || expiryMonth > 12) {
      setError("Invalid month");
      return false;
    }

    if (
      expiryYear < currentYear ||
      (expiryYear === currentYear && expiryMonth < currentMonth)
    ) {
      setError("The expiry date cannot be in the past");
      return false;
    }

    if (expiryYear > currentYear + 10) {
      setError("The expiry date is too far in the future");
      return false;
    }

    setError("");
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const formatted = formatExpiryDate(input);
    setExpiryDate(formatted);

    if (formatted.length === 5) {
      validateExpiryDate(formatted);
    } else {
      setError("");
    }
  };

  //   const handleSubmit = (e: React.FormEvent) => {
  //     e.preventDefault();
  //     if (validateExpiryDate(expiryDate)) {
  //       alert(`Valid expiry date: ${expiryDate}`);
  //     }
  //   };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      if (inputRef.current) {
        inputRef.current.removeEventListener("keydown", handleKeyDown);
      }
    };
  }, [expiryDate]);

  useEffect(() => {
    getErrorMsg(error);
  }, [error]);
  useEffect(() => {
    if (!!expiryDate && validateExpiryDate(expiryDate)) {
      getExpiryDate(expiryDate);
    }
  }, [expiryDate]);
  console.log("error======================#919B9B", error);

  return (
    <InputFieldCommon
      id="expiryDate"
      ref={inputRef}
      className={customClass || ""}
      placeholder="MM/YY"
      value={expiryDate}
      onChange={handleInputChange}
      maxLength={5}
      aria-invalid={!!error}
      aria-describedby="expiryDateError"
    />
  );
};

export default memo(CardExpiryDateInputHandler);
