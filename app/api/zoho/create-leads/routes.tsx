// import axios from "axios";
// import { getAccessToken } from "@/lib/zoho";

// export async function POST(req) {
//   const body = await req.json();
//   const token = await getAccessToken();

//   await axios.post(
//     "https://www.zohoapis.in/crm/v2/Leads",
//     {
//       data: [
//         {
//           Last_Name: body.name,
//           Email: body.email,
//           Phone: body.phone,
//         },
//       ],
//     },
//     {
//       headers: { Authorization: `Zoho-oauthtoken ${token}` },
//     }
//   );

//   return Response.json({ success: true });
// }