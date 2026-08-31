import { spawn } from "node:child_process";
import { resolve } from "node:path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const profileDirectory = resolve("data/teams/browser-profile");
const channelUrl =
  "https://teams.cloud.microsoft/l/channel/19%3A16cc8d227d7344579125b6117bda1b6e%40thread.skype/Tech%20Share?groupId=64d4d2da-f4b7-4bf1-96b0-4e6c40173bcd&tenantId=aee6e3c9-711e-4c7c-bd27-04f2307db20d";

const chrome = spawn(
  chromePath,
  ["--remote-debugging-port=9222", `--user-data-dir=${profileDirectory}`, channelUrl],
  { detached: true, stdio: "ignore" },
);
chrome.unref();
console.log("Opened persistent Teams Chrome on debugging port 9222.");
console.log("Sign in once, then leave this Chrome window open for later captures.");