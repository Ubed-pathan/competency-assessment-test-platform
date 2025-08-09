import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTimer, stopTimer } from '../store/slices/assessmentSlice';
import { addNotification } from '../store/slices/uiSlice';

interface UseTimerOptions {
  onExpire?: () => void;
  warningTime?: number; // Show warning when this many seconds remain
  onWarning?: () => void;
}

export const useTimer = (options: UseTimerOptions = {}) => {
  const dispatch = useDispatch();
  const timer = useSelector((state: { assessment?: { timer?: { timeRemaining: number; isRunning: boolean; hasExpired: boolean } } }) => 
    state.assessment?.timer || {
      timeRemaining: 0,
      isRunning: false,
      hasExpired: false,
    }
  );
  const intervalRef = useRef<number | null>(null);
  const warningShownRef = useRef(false);

  const { onExpire, warningTime = 300, onWarning } = options; // Default warning at 5 minutes

  useEffect(() => {
    if (timer.isRunning && timer.timeRemaining > 0) {
      intervalRef.current = window.setInterval(() => {
        dispatch(updateTimer(timer.timeRemaining - 1));
      }, 1000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [timer.isRunning, timer.timeRemaining, dispatch]);

  // Handle timer expiration
  useEffect(() => {
    if (timer.hasExpired && onExpire) {
      dispatch(stopTimer());
      onExpire();
    }
  }, [timer.hasExpired, onExpire, dispatch]);

  // Handle warning
  useEffect(() => {
    if (
      timer.timeRemaining <= warningTime &&
      timer.timeRemaining > 0 &&
      !warningShownRef.current &&
      timer.isRunning
    ) {
      warningShownRef.current = true;
      if (onWarning) {
        onWarning();
      } else {
        dispatch(addNotification({
          type: 'warning',
          title: 'Time Warning',
          message: `Only ${Math.floor(warningTime / 60)} minutes remaining!`,
          duration: 5000,
        }));
      }
    }

    // Reset warning flag if timer is reset or time increases
    if (timer.timeRemaining > warningTime) {
      warningShownRef.current = false;
    }
  }, [timer.timeRemaining, timer.isRunning, warningTime, onWarning, dispatch]);

  return {
    timeRemaining: timer.timeRemaining,
    isRunning: timer.isRunning,
    hasExpired: timer.hasExpired,
  };
};
