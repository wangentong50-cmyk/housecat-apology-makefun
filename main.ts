// A housecat's apology, delivered with zero remorse and one demand.
// The joke is the reversal: the cat isn't sorry, the human should be.
// Writes the line to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

function buildApology(): string {
  const deed = "I knocked your favourite mug off the table";
  const twist = "while I regret nothing, I will allow you to apologize to me";
  const excuse = "for leaving it where gravity could reach it";
  return `${deed}, and ${twist} ${excuse}.`;
}

const line = buildApology();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
