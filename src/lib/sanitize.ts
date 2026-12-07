const disallowedControls = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function stripControls(value: string): string {
  return value.replace(disallowedControls, "");
}

/** Single-line fields must not be able to break email headers or HTML. */
export function oneLine(value: string): string {
  return stripControls(value).replace(/[\r\n]+/g, " ").replace(/[<>]/g, "").trim();
}

export function messageBody(value: string): string {
  return stripControls(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
}
