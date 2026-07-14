import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  [Symbol.iterator](): Iterator<UserData> {
    const lines = readFileSync(this.filePath, "utf-8")
      .split("\n")
      .filter(Boolean);

    const rows = lines.slice(1);
    let index = 0;

    return {
      next(): IteratorResult<UserData> {
        if (index >= rows.length) {
          return { value: undefined as any, done: true };
        }
        const [id, name, email, phone] = rows[index++].split(",");
        return {
          value: { id: Number(id), name, email, phone },
          done: false,
        };
      },
    };
  }
}