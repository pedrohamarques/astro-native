import AlertIcon from '../../icons/AlertIcon';
import CircleCheckIcon from '../../icons/CircleCheckIcon';
import InfoIcon from '../../icons/InfoIcon';
import WarningIcon from '../../icons/WarningIcon';

/** The icon that tells each meaning of a `Banner` or `Toast` apart without color. */
export const STATUS_ICONS = {
  neutral: undefined,
  info: InfoIcon,
  success: CircleCheckIcon,
  warning: WarningIcon,
  danger: AlertIcon,
};
