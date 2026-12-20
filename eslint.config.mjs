import vitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [...vitals, ...typescript, {rules: {"@typescript-eslint/no-explicit-any": "error"}}];
export default config;
