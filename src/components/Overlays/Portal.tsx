import React, { ReactNode } from 'react';

import ModalPortal from './ModalPortal';

export interface PortalProps {
  children: ReactNode;
  /** Called when the user asks to close what floats */
  onClose: () => void;
  /** Hides it from screen readers on the web, for what they read elsewhere */
  'aria-hidden'?: boolean;
  testID: string;
}

/** Draws over the app in a window of its own, so that no parent clips it. A touch outside closes it. */
function Portal(props: PortalProps) {
  return <ModalPortal {...props} />;
}

export default Portal;
