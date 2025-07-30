// "use client"

import styles from './SubscriptionForm.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface SubscriptionFormProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function SubscriptionForm({content}: SubscriptionFormProps) {
  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <h5>SubscriptionForm</h5>
      </div>
    </div></InViewAnim>
  );
}