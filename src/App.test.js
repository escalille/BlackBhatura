// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlackBhatura title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlackBhatura/i);
    expect(titleElement).toBeInTheDocument();
});
