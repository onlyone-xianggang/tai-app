"use strict";
const even = "development";
let URL = "https://vnapi.nutrafolpro.com";
switch (even) {
  case "production":
    URL = "https://vnapi.nutrafolpro.com";
    break;
  case "development":
    URL = "https://vnapi.nutrafolpro.com";
    break;
  case "test":
    URL = "https://vnapi.nutrafolpro.com";
    break;
  case "User Acceptance Test":
    URL = "https://vnapi.nutrafolpro.com";
}
const evenURL = URL;
exports.evenURL = evenURL;
