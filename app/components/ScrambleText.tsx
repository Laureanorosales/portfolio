import styles from './ScrambleText.module.css';

export default function ScrambleText({ children }: { children: string }) {
 return <span className={styles.root} data-scramble><span className={styles.original}>{children}</span><span className={styles.visual} aria-hidden="true" /></span>;
}
