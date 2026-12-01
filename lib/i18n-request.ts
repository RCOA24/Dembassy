import { getRequestConfig } from "next-intl/server";
import { messagesFor } from "../lib/messages";

export default getRequestConfig(() => ({
  locale: "en",
  messages: messagesFor("en"),
}));
