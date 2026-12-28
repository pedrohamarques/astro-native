export const timeTravel = (msToAdvance = 10) => {
  jest.advanceTimersByTime(msToAdvance);
};

export const setupTimeTravel = () => {
  jest.useFakeTimers({ now: 0 });
};
