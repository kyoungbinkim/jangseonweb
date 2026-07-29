import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the Yooshin mark on home', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: '유신 홈' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: '유신 브랜드' })).toBeInTheDocument();
});

test('navigates between calculator pages from the sidebar', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'CM 대가 산출' }));
  expect(screen.getByRole('heading', { name: 'CM 대가 산출' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '연봉 산정' }));
  expect(screen.getByRole('heading', { name: '연봉 산정' })).toBeInTheDocument();
});
