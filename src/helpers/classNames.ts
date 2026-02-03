export const classNames = (
  ...args: Array<string | null | false | undefined>
) => {
  return args.filter(Boolean).join(' ')
}
