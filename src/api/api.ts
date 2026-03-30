import axios from "axios";

export default axios.create({
  baseURL: "https://admission-crm-production.up.railway.app/api",
});