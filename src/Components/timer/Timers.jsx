import Time from './Time';
import styles from './timer.module.scss';
import Countdown from 'react-countdown';

const Timers = () => {
    const Completionist = () => <span>You are good to go!</span>;
    const renderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) {
    // Render a completed state
    return <Completionist />;
  } else {
    // Render a countdown
    return <Time days={days} hours={hours} minutes={minutes} seconds={seconds}/>;
  }
};

  

  return (
    <div className={styles.coundown}>
        
        <Countdown
    date={Date.now() + 6566400000}
    renderer={renderer}
  />
    

        
    </div>
  )
}

export default Timers
