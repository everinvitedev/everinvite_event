/* eslint-disable no-nested-ternary */
/* eslint-disable import/no-extraneous-dependencies */
import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import {
  DateTimePicker,
  DesktopDatePicker,
  LocalizationProvider
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import React, { useEffect, useState } from "react";
import CalendarIcon from "../Icons/CalendarIcon";

const DatepickerWrapper = styled(Box)`
  width: 100%;
  .datepickerSectionWrap {
    width: 100%;
    .MuiFormControl-root {
      width: 100%;
      .MuiFormLabel-root {
        transform: inherit;
        color: #919b9b;
        font-weight: 300;
        left: 20px;
        top: 16px;
        &.MuiInputLabel-shrink {
          display: none;
        }
      }
    }
    .MuiInputBase-root {
      border: 1px solid #D0D5DD;
      border-radius: 10px;
      background: ${primaryColors?.white};
      @media (max-width: 1199px) {
        padding-right: 10px !important;
      }
    }
    .MuiInputBase-input {
      padding: 0;
      height: 55px;
      padding: 3px 16px;
      box-sizing: border-box;
      font-size: 16px;
      line-height: 1.2;
      color: #000000;
      font-weight: 300;
    }
    .MuiInputAdornment-root {
      height: auto;
      max-height: inherit;
      margin: 0;
      margin-right: 10px;
      .MuiButtonBase-root {
        padding: 0;
        background: transparent !important;
      }
    }
    .MuiOutlinedInput-notchedOutline {
      display: none;
    }
  }
`;
interface DatePickerProps {
  label?: string;
  className?: string;
  typeTwo?: boolean;
  typeThree?: boolean;
  laleblName?: string | boolean;
  CalendarPropsIcon?: any | React.ReactNode;
  getSelecteDate?: any;
  value?: any;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

type DateTimeType = {
  hour: number;
  minute: number;
};

const TimeFormatReturn = ({ hour, minute }: DateTimeType) => {
  return ` ${
    hour > 12
      ? hour - 12 > 9
        ? hour - 12
        : `0${hour - 12}`
      : hour > 9
      ? hour
      : `0${hour}`
  } : ${minute > 9 ? minute : `0${minute}`} ${hour >= 12 ? `PM` : `AM`}
   `;
};

function Datepickersection({
  label,
  value,
  className,
  typeTwo,
  typeThree,
  laleblName,
  CalendarPropsIcon,
  getSelecteDate = () => {}
}: DatePickerProps) {
  const [date, setDate] = React.useState<Dayjs | null | any>(null);
  const [SelectedDate, setSelectedDate] = useState(
    `${months[dayjs().month()]}, ${dayjs().year()}`
  );

  const [SelectedDateTime, setSelectedDateTime] = useState(
    `${daysOfWeek[dayjs().day()]} ${dayjs().date()} ${
      months[dayjs().month()]
    } ${dayjs().year()} , ${TimeFormatReturn({
      hour: dayjs().hour(),
      minute: dayjs().minute()
    })}`
  );
  // useEffect(() => {
  //   !!date && dayjs(date).isValid() && getSelecteDate(date?.toISOString());
  // }, [date]);

  useEffect(() => {
    !!value && dayjs(value).isValid() && setDate(value);
  }, [value]);

  return (
    <DatepickerWrapper>
      <Box className={`datepickerSectionWrap ${className}`}>
        {laleblName && (
          <Box className="Input_heading">
            <Typography variant="body1" sx={{ fontSize: '13px' }}>{laleblName}</Typography>
          </Box>
        )}

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          {typeThree ? (
            <>
              <DateTimePicker
                label={label}
                value={date ? date : label}
                ampm
                onChange={(newValue) => {
                  setDate(newValue);

                  setSelectedDateTime(
                    `${daysOfWeek[newValue!.day()]} ${newValue!.date()} ${
                      months[newValue!.month()]
                    } ${newValue!.year()} , ${TimeFormatReturn({
                      hour: newValue!.hour(),
                      minute: newValue!.minute()
                    })}`
                  );

                  !!newValue && dayjs(newValue).isValid()
                    ? getSelecteDate(newValue?.toISOString())
                    : getSelecteDate(null);
                }}
                minDate={dayjs()}
              />
              <TextField
                fullWidth
                value={SelectedDateTime}
                className="abs_textField"
              />
            </>
          ) : (
            <>
              <DesktopDatePicker
                label={label}
                value={date ? date : label}
                onChange={(newValue) => {
                  setDate(newValue);
                  setSelectedDate(
                    `${months[newValue!.month()]}, ${newValue!.year()}`
                  );
                  !!newValue && dayjs(newValue).isValid()
                    ? getSelecteDate(newValue?.toISOString())
                    : getSelecteDate(null);
                }}
                views={typeTwo ? ["month", "year"] : ["year", "month", "day"]}
                minDate={dayjs()}
                slots={{
                  openPickerIcon: CalendarPropsIcon || CalendarIcon
                }}
              />
              {typeTwo && (
                <TextField
                  fullWidth
                  value={SelectedDate}
                  className="abs_textField"
                />
              )}
            </>
          )}
        </LocalizationProvider>
      </Box>
    </DatepickerWrapper>
  );
}

export default Datepickersection;
