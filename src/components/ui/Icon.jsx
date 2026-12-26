export function Icon({ name, icons, size = 18, ...props }) {
  const Component = icons[name];
  return Component ? <Component size={size} strokeWidth={1.8} aria-hidden="true" {...props} /> : null;
}
