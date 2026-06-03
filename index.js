#!/usr/bin/env node

const download = require("download");
const extract = require("extract-zip");
const fs = require("fs");
const path = require("path");

(async () => {
  try {
    const projectName = process.argv[2] || "myproject";

    const zipPath = path.join(process.cwd(), "project.zip");

    console.log("Downloading Yacloz...");

    await download(
      "https://github.com/roadeq/yclz/archive/refs/heads/main.zip",
      process.cwd(),
      {
        filename: "project.zip"
      }
    );

    console.log("Extracting files...");

    await extract(zipPath, {
      dir: process.cwd()
    });

    fs.renameSync(
      path.join(process.cwd(), "yclz-main"),
      path.join(process.cwd(), projectName)
    );

    fs.unlinkSync(zipPath);

    console.log("Done!");
    console.log(`Project created: ${projectName}`);
  } catch (err) {
    console.error(err);
  }
})();