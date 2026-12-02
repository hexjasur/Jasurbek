// @ts-check
import { appRoot } from "@prisma/composer";
import jasurbekSite from "./service.mjs";

export default appRoot("jasurbek", ({ provision }) => {
  provision(jasurbekSite);
});
