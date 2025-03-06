#!/usr/bin/env node

import { Command } from "commander";
import _ from "lodash";
import fs from "node:fs";
import { join } from "node:path";

const program = new Command();

program.name("repo-tools").description("Toolbox for working with this repo");

program
  .command("new-post")
  .argument("<title>", "the title of the new post")
  .action((title, options) => {
    const slug = _.kebabCase(title);
    const folderName = `./blog/9999-12-31/${slug}/index.md`;
    const fileName = join(folderName, "index.md");
    const content = `---
draft: true
title: ${title}
---
`;

    console.debug("Creating a new draft post", { title, fileName });

    try {
      if (!fs.existsSync(folderName)) {
        fs.mkdirSync(folderName, { recursive: true });
      }
      fs.writeFileSync(fileName, content, { flag: "w+" });
    } catch (err) {
      console.error(err);
    }
  });

program.parse();
