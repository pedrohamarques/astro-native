import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import { PrimaryTextVerySmall, PrimaryTextSmall, PrimaryTextMedium, PrimaryTextLarge } from '../PrimaryText';

describe('Text', () => {
  describe('PrimaryTextVerySmall', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <PrimaryTextVerySmall>The quick brown fox jumps over the lazy dog</PrimaryTextVerySmall>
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
        <PrimaryTextVerySmall bold>The quick brown fox jumps over the lazy dog</PrimaryTextVerySmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 12,
        })
      );
    });

    it('renders with semibold', async () => {
      const { getByText } = await render(
        <PrimaryTextVerySmall semiBold>The quick brown fox jumps over the lazy dog</PrimaryTextVerySmall>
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

  describe('PrimaryTextSmall', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <PrimaryTextSmall>The quick brown fox jumps over the lazy dog</PrimaryTextSmall>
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
        <PrimaryTextSmall bold>The quick brown fox jumps over the lazy dog</PrimaryTextSmall>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 14,
        })
      );
    });

    it('renders with semibold', async () => {
      const { getByText } = await render(
        <PrimaryTextSmall semiBold>The quick brown fox jumps over the lazy dog</PrimaryTextSmall>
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

  describe('PrimaryTextMedium', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <PrimaryTextMedium>The quick brown fox jumps over the lazy dog</PrimaryTextMedium>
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
        <PrimaryTextMedium bold>The quick brown fox jumps over the lazy dog</PrimaryTextMedium>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 16,
        })
      );
    });

    it('renders with semibold', async () => {
      const { getByText } = await render(
        <PrimaryTextMedium semiBold>The quick brown fox jumps over the lazy dog</PrimaryTextMedium>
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

  describe('PrimaryTextLarge', () => {
    it('renders correctly', async () => {
      const { getByText } = await render(
        <PrimaryTextLarge>The quick brown fox jumps over the lazy dog</PrimaryTextLarge>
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
        <PrimaryTextLarge bold>The quick brown fox jumps over the lazy dog</PrimaryTextLarge>
      );

      const text = getByText('The quick brown fox jumps over the lazy dog');

      expect(StyleSheet.flatten(text.props.style)).toEqual(
        expect.objectContaining({
          fontFamily: 'Poppins-SemiBold',
          fontSize: 24,
        })
      );
    });

    it('renders with semibold', async () => {
      const { getByText } = await render(
        <PrimaryTextLarge semiBold>The quick brown fox jumps over the lazy dog</PrimaryTextLarge>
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
