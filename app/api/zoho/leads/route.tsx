// import axios from "axios";
// import { getAccessToken } from "@/lib/zoho";

// export async function GET() {
//   const token = await getAccessToken();

//   const response = await axios.get(
//     "https://www.zohoapis.in/crm/v2/Leads",
//     {
//       headers: { Authorization: `Zoho-oauthtoken ${token}` },
//     }
//   );

//   return Response.json(response.data);
// }