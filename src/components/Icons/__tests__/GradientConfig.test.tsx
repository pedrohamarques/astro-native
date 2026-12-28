import React from 'react';
import { render } from '@testing-library/react-native';

import GradientConfig from '../GradientConfig';

describe('GradientConfig', () => {
  it('when gradient has three colors', async () => {
    const { toJSON } = await render(<GradientConfig id="GradientId" gradient="nebulosa" />);

    expect(toJSON()).toMatchInlineSnapshot(`
     <RNSVGLinearGradient
       gradient={
         [
           0,
           -3044653,
           0.5,
           -16728376,
           1,
           -8133627,
         ]
       }
       gradientTransform={null}
       gradientUnits={0}
       name="GradientId"
       x1="0"
       x2="1"
       y1="1"
       y2="0"
     />
    `);
  });

  it('when gradient has three colors', async () => {
    const { toJSON } = await render(<GradientConfig id="GradientId" gradient="sombrero" />);

    expect(toJSON()).toMatchInlineSnapshot(`
     <RNSVGLinearGradient
       gradient={
         [
           0,
           -9197570,
           1,
           -6554813,
         ]
       }
       gradientTransform={null}
       gradientUnits={0}
       name="GradientId"
       x1="0"
       x2="1"
       y1="1"
       y2="0"
     />
    `);
  });
});
