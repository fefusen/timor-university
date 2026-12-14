import { createAuth } from "@web3-university/auth";
import { createPrismaClient } from "@web3-university/db";

import { ENV } from "./env.server";

export const db = createPrismaClient(ENV);
export const auth = createAuth(ENV, db);
