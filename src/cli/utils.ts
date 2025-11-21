import { bold, green, red } from "@std/fmt/colors";

export function fail(message: string): never {
  console.error(red(message));
  Deno.exit(1);
}

export function success(message: string) {
  console.log(bold(green(message)));
}
