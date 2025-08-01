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
        <h3>Follow Us</h3>
        <p>Subscribe to our newsletter to get the latest updates and offers.</p>
        <form action="https://bizybee.us21.list-manage.com/subscribe/post
          ?u=1234567890&amp;id=1234567890" method="post" target="_blank" noValidate>
          <input type="email" name="EMAIL" placeholder="Enter your email address" required />
          <button type="submit">Subscribe</button>
        </form>
        <p className={styles.note}>We respect your privacy. Unsubscribe at any time.</p>
      </div>
    </div></InViewAnim>
  );
}