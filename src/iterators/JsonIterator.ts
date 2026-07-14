import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class JsonIterator implements Iterable<UserData> {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  [Symbol.iterator](): Iterator<UserData> {
    const users: UserData[] = JSON.parse(readFileSync(this.filePath, "utf-8"));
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