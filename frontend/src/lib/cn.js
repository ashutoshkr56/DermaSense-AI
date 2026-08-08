/**
 * Tiny className joiner — filters out falsy values so we can write
 * conditional classes without pulling in extra dependencies.
 *
 * @param {...(string | false | null | undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}
