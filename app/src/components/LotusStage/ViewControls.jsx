import { Button } from '../Button/Button.jsx';
import styles from './LotusStage.module.css';

export function ViewControls({ visible, onZoomIn, onZoomOut, onReset }) {
  return (
    <div className={`${styles.controls} ${visible ? styles.visible : ''}`}>
      <Button variant="round" aria-label="Zoom out" onClick={onZoomOut}>
        −
      </Button>
      <Button variant="round" aria-label="Zoom in" onClick={onZoomIn}>
        +
      </Button>
      <Button onClick={onReset}>Reset view</Button>
    </div>
  );
}
