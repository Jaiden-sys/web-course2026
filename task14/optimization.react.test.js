import React from 'react';
import { test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
const { renders } = vi.hoisted(() => ({ renders: vi.fn() }));
vi.mock('../task8-9/src/components/TodoItem', () => ({
  default: (props) => {
    renders(props.task.text);
    return React.createElement(
      'button',
      { onClick: () => props.onToggle(props.task.id) },
      props.task.text,
    );
  },
}));
import App from '../task8-9/src/App';
test('memoized items do not render while typing or when a different task changes', async () => {
  localStorage.clear();
  renders.mockClear();
  const user = userEvent.setup();
  render(React.createElement(App));
  await user.type(screen.getByRole('textbox'), 'A{Enter}');
  await user.type(screen.getByRole('textbox'), 'B{Enter}');
  const before = renders.mock.calls.length;
  await user.type(screen.getByRole('textbox'), 'Typing');
  expect(renders.mock.calls.length).toBe(before);
  renders.mockClear();
  await user.click(screen.getByRole('button', { name: 'A', exact: true }));
  expect(renders.mock.calls.map((call) => call[0])).toEqual(['A']);
});
