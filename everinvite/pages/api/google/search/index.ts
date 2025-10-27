// import axios from "axios";
// import { NextResponse } from "next/server";

// export const POST = async (request: Request) : Promise<void | Response> => {
//   const { input } = await request.json();
//   try {
//     const response = await axios.get(
//       "https://maps.googleapis.com/maps/api/place/autocomplete/json",
//       {
//         params: {
//           input,
//           key:
//             process.env.NEXT_GOOGLE_API_KEY ||
//             "AIzaSyCH18Dc8LSN0ob-Kq1H9gTCYD3UHWifh6s",
//         },
//       }
//     );
//     return new Response(
//       JSON.stringify({
//         data: response.data.predictions,
//       })
//     );
//   } catch (error) {
//     //
//     return new Response(
//         JSON.stringify({
//           data: null,
//         })
//       );
//   }
// };

import { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

const googleKey = process.env.NEXT_GOOGLE_API_KEY;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { input } = req.query;

  if (!input) {
    return res.status(400).json({ error: "Input parameter is required" });
  }

  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/place/autocomplete/json",
      {
        params: {
          input,
          key: googleKey,
          components: "country:us"
        }
      }
    );

    return res.status(200).json(response.data);
  } catch (error: any) {
    console.error("Error fetching location details:", error.message);
    return res.status(500).json({ error: "Failed to fetch location details" });
  }
}
