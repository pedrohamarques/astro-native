import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import { SecondaryTextVerySmall, SecondaryTextSmall, SecondaryTextMedium, SecondaryTextLarge } from '../SecondaryText';

describe('Text', () => {
  describe('SecondaryTextVerySmall', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <SecondaryTextVerySmall>The quick brown fox jumps over the lazy dog</SecondaryTextVerySmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Regular',
          fontSize: 12,
        })
      );
    });

    it('renders with bold', async () => {
      const { getByText } = await render(
        <SecondaryTextVerySmall bold>The quick brown fox jumps over the lazy dog</SecondaryTextVerySmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 12,
        })
      );
    });
  });

  describe('SecondaryTextSmall', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <SecondaryTextSmall>The quick brown fox jumps over the lazy dog</SecondaryTextSmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Regular',
          fontSize: 14,
        })
      );
    });

    it('renders with bold', async () => {
      const { getByText } = await render(
        <SecondaryTextSmall bold>The quick brown fox jumps over the lazy dog</SecondaryTextSmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 14,
        })
      );
    });
  });

  describe('SecondaryTextMedium', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <SecondaryTextMedium>The quick brown fox jumps over the lazy dog</SecondaryTextMedium>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Regular',
          fontSize: 16,
        })
      );
    });

    it('renders with bold', async () => {
      const { getByText } = await render(
        <SecondaryTextMedium bold>The quick brown fox jumps over the lazy dog</SecondaryTextMedium>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 16,
        })
      );
    });
  });

  describe('SecondaryTextLarge', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <SecondaryTextLarge>The quick brown fox jumps over the lazy dog</SecondaryTextLarge>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-Regular',
          fontSize: 24,
        })
      );
    });

    it('renders with bold', async () => {
      const { getByText } = await render(
        <SecondaryTextLarge bold>The quick brown fox jumps over the lazy dog</SecondaryTextLarge>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 24,
        })
      );
    });
  });
});
