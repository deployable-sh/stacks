export function fmtRam(ramMiB: number): string {
  return ramMiB >= 1024 ? `${+(ramMiB / 1024).toFixed(1)} GiB` : `${ramMiB} MiB`;
}
