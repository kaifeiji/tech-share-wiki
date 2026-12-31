import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { resolve } from "node:path";
import JSZip from "jszip";

const host = "127.0.0.1";
const port = Number(process.env.COPILOT_WIKI_PROXY_PORT ?? 31842);
const workspace = resolve(".");
const copilotCommand = process.platform === "win32"
  ? process.execPath
  : "npx";
const copilotPrefix = process.platform === "win32"
  ? [resolve("node_modules/@github/copilot/npm-loader.js")]
  : ["copilot"];

function xmlEscape(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function createPromptDocx(prompt) {
  const directory = await mkdtemp(join(tmpdir(), "tech-share-copilot-"));
  const path = join(directory, "prompt.docx");
  const zip = new JSZip();
  zip.file("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  zip.file("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  const paragraphs = prompt
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => `<w:p><w:r><w:t xml:space="preserve">${xmlEscape(line)}</w:t></w:r></w:p>`)
    .join("");
  zip.file("word/document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr/></w:body></w:document>`);
  await writeFile(path, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  return { directory, path };
}

function promptFromRequest(body) {
  return (Array.isArray(body.messages) ? body.messages : [])
    .map((message) => {
      const role = String(message.role ?? "user").toUpperCase();
      const content = typeof message.content === "string"
        ? message.content
        : JSON.stringify(message.content);
      return `# ${role}\n${content}`;
    })
    .join("\n\n");
}

function runCopilot(prompt) {
  return new Promise((resolvePromise, reject) => {
    let tempDirectory;
    const finish = async (code, stdout, stderr) => {
      if (tempDirectory) await rm(tempDirectory, { recursive: true, force: true }).catch(() => {});
      if (code !== 0) {
        reject(new Error(stderr.trim() || `Copilot CLI exited with code ${code}`));
        return;
      }
      resolvePromise(stdout.trim());
    };

    (async () => {
      const promptDocx = await createPromptDocx(prompt);
      tempDirectory = promptDocx.directory;
      const child = spawn(copilotCommand, [
        ...copilotPrefix,
        "-C",
        workspace,
        "-p",
        "Read the attached DOCX prompt completely and respond exactly according to it.",
        "--attachment",
        promptDocx.path,
        "--silent",
        "--no-custom-instructions",
        "--no-auto-update",
        "--model",
        "auto",
        "--output-format",
        "text",
      ], {
        cwd: workspace,
        env: process.env,
        windowsHide: true,
      });

      let stdout = "";
      let stderr = "";
      child.stdout.setEncoding("utf8");
      child.stderr.setEncoding("utf8");
      child.stdout.on("data", (chunk) => { stdout += chunk; });
      child.stderr.on("data", (chunk) => { stderr += chunk; });
      child.on("error", reject);
      child.on("close", (code) => {
        void finish(code, stdout, stderr);
      });
    })().catch(async (error) => {
      if (tempDirectory) await rm(tempDirectory, { recursive: true, force: true }).catch(() => {});
      reject(error);
    });
  });
}

const server = createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ status: "ok", provider: "copilot-cli" }));
    return;
  }

  if (request.method !== "POST" || !request.url?.startsWith("/v1/chat/completions")) {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  let raw = "";
  request.setEncoding("utf8");
  request.on("data", (chunk) => { raw += chunk; });
  request.on("end", async () => {
    try {
      const body = JSON.parse(raw);
      const content = await runCopilot(promptFromRequest(body));
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({
        id: "chatcmpl-copilot-cli",
        object: "chat.completion",
        created: Math.floor(Date.now() / 1000),
        model: body.model ?? "auto",
        choices: [{
          index: 0,
          message: { role: "assistant", content },
          finish_reason: "stop",
        }],
        usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
      }));
    } catch (error) {
      response.writeHead(502, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ error: error.message }));
    }
  });
});

server.listen(port, host, () => {
  console.log(`Copilot wiki proxy listening on http://${host}:${port}/v1`);
});
