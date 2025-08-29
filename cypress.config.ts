import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    env: {
      credentials: {
        custodian: {
          username: "custodian_user",
          password: "custodian_pass"
        },
        reviewer: {
          username: "reviewer_user",
          password: "reviewer_pass"
        }
      },
      custodianRole: {
        dev: {
          baseUrl: "http://localhost:3000"
        }
      }
    }
  }
});