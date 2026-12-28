import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import { TitleSmall, TitleMedium, TitleLarge } from '../Title';

describe('Title', () => {
  describe('TitleSmall', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(<TitleSmall>The quick brown fox jumps over the lazy dog</TitleSmall>);

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Bold',
          fontSize: 32,
        })
      );
    });
  });

  describe('TitleMedium', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(<TitleMedium>The quick brown fox jumps over the lazy dog</TitleMedium>);

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Bold',
          fontSize: 40,
        })
      );
    });
  });

  describe('TitleLarge', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(<TitleLarge>The quick brown fox jumps over the lazy dog</TitleLarge>);

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Bold',
          fontSize: 48,
        })
      );
    });
  });
});
