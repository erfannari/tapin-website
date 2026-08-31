export function localeAgnosticPath(path: string) {
  const stripped = path.replace(/^\/en(?=\/|$)/, '')
  return stripped || '/'
}
