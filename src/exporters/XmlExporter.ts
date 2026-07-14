import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const users = this.data
      .map(
        ({ id, name, email, phone }) =>
          `  <user>\n    <id>${id}</id>\n    <name>${name}</name>\n    <email>${email}</email>\n    <phone>${phone}</phone>\n  </user>`
      )
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<users>\n${users}\n</users>`;
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    const filePath = "dist/users.xml";
    const dir = dirname(filePath);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(filePath, this.result);
    console.log(`[XML] Збережено: ${filePath}`);
  }
}