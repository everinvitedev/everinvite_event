import { endpoints } from "@/api/endpoints";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { GET_ADDRESS_DETAILS } from "../react-key/googleApis.keys";

const googleKey =
  process.env.NEXT_GOOGLE_API_KEY ?? "AIzaSyCH18Dc8LSN0ob-Kq1H9gTCYD3UHWifh6s";

const getAddresslist = async (address: string = "") => {
  if (!address) {
    throw new Error("Address is required to fetch location details.");
  }

  const url = `/api/google/search`;
  const params = { input: address };

  try {
    const res = await axios.get(url, { params });
    return res.data;
  } catch (error) {
    console.error("Error fetching location details:", error);
    throw error;
  }
};

export const useGoogleLocDetails = (address: string = "") => {
  console.log("address:", address);

  return useQuery({
    queryFn: () => getAddresslist(address),
    queryKey: [GET_ADDRESS_DETAILS, address],
    enabled: !!address, // Only run the query if address is provided
    select: (data: any) =>
      data?.predictions && data.predictions.length > 0 ? data.predictions : null
    // onError: (error) => {
    //   console.error("Error in useGoogleLocDetails query:", error);
    // },
  });
};

const getLatLong = async (address: string = "") => {
  const res = await axios.get(
    `${endpoints?.google_apis?.map}${!!address ? `?address=${address}` : ""}${
      !!address && !!googleKey
        ? `&key=${
            process.env.NEXT_GOOGLE_API_KEY ??
            "AIzaSyCH18Dc8LSN0ob-Kq1H9gTCYD3UHWifh6s"
          }`
        : ""
    }`
  );
  return res;
};

export const useGetLatLongOfAddress = (address: string = "") =>
  useQuery({
    queryFn: () => getLatLong(address),
    queryKey: [GET_ADDRESS_DETAILS, address],
    enabled: !!address,
    select: (data: any) =>
      !!data?.data?.results &&
      data?.data?.results?.length > 0 &&
      data?.data?.results[0]?.geometry?.location
        ? data?.data?.results[0]?.geometry?.location
        : []
  });
