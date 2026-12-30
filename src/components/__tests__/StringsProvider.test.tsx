import React from 'react';
import { render } from '@testing-library/react-native';

import Banner from '../Feedback/Banner';
import ProgressBar from '../Feedback/ProgressBar';
import Spinner from '../Feedback/Spinner';
import TextInput from '../Inputs/TextInput';
import { StringsProvider } from '../StringsProvider';

describe('StringsProvider', () => {
  it('translates the built-in texts, keeping those left out from the provider around it', async () => {
    const { getByRole } = await render(
      <StringsProvider strings={{ showPassword: 'Mostrar senha', loading: 'Carregando' }}>
        <StringsProvider strings={{ progress: 'Progresso' }}>
          <Spinner />
          <ProgressBar value={0.5} />
          <TextInput label="Senha" password />
        </StringsProvider>
      </StringsProvider>
    );

    expect(getByRole('progressbar', { name: 'Carregando' })).toBeTruthy();
    expect(getByRole('progressbar', { name: 'Progresso' })).toBeTruthy();
    expect(getByRole('button', { name: 'Mostrar senha' })).toBeTruthy();
  });

  it('gives way to a label prop', async () => {
    const { getByRole } = await render(
      <StringsProvider strings={{ dismiss: 'Dispensar' }}>
        <Banner title="Saved" dismissLabel="Hide" onDismiss={() => {}}>
          Your changes are saved.
        </Banner>
      </StringsProvider>
    );

    expect(getByRole('button', { name: 'Hide' })).toBeTruthy();
  });
});
