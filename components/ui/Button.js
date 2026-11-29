import Link from "next/link";
import styles from "./Button.module.css";

// One button style for the whole app. `variant="primary"` is the main
// action, `variant="danger"` is for deleting.
// Given an `href` it renders a Link styled as a button (e.g. Cancel),
// otherwise a real <button>. Any other props (type, onClick, disabled,
// transitionTypes...) are passed straight through.
export default function Button({ variant, href, className, ...props }) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return <Link href={href} className={classes} {...props} />;
  }

  return <button type="button" className={classes} {...props} />;
}
