import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  [Symbol.iterator](): Iterator<UserData> {
    const xml = readFileSync(this.filePath, "utf-8");
    const parser = new XMLParser({ parseTagValue: true });
    const parsed = parser.parse(xml);
    const users: UserData[] = parsed.users.user;
    let index = 0;

    return {
      next(): IteratorResult<UserData> {
        if (index >= users.length) {
          return { value: undefined as any, done: true };
        }
        return { value: users[index++], done: false };
      },
    };
  }
}