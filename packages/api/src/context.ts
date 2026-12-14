import type { Session } from "@web3-university/auth";
import type { Database } from "@web3-university/db";

export type Context = {
  session: Session | null;
  db: Database;
};
