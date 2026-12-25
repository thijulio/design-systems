import { createRef, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Drawer } from './Drawer';

const OpenerHarness = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Drawer
        closeLabel="Close"
        open={open}
        title="Filters"
        onClose={() => setOpen(false)}
      >
        <input aria-label="Name" />
      </Drawer>
    </>
  );
};

describe('Drawer', () => {
  test('does not render when closed', () => {
    render(
      <Drawer
        closeLabel="Close"
        open={false}
        title="Filters"
        onClose={jest.fn()}
      >
        Content
      </Drawer>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('is a modal dialog named by its title, with its content and footer', () => {
    render(
      <Drawer
        closeLabel="Close"
        open
        title="Filters"
        onClose={jest.fn()}
        footer={<button>Apply</button>}
      >
        Content
      </Drawer>,
    );
    const drawer = screen.getByRole('dialog', { name: 'Filters' });
    expect(drawer).toHaveAttribute('aria-modal', 'true');
    expect(drawer).toHaveTextContent('Content');
    expect(drawer).toContainElement(
      screen.getByRole('button', { name: 'Apply' }),
    );
  });

  test('closes on Escape and hands focus back to the opener', () => {
    render(<OpenerHarness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    opener.focus();
    fireEvent.click(opener);
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).toBeNull();
    expect(opener).toHaveFocus();
  });

  test('closes on a press outside the panel unless told not to', () => {
    const onClose = jest.fn();
    const drawer = (props: { closeOnOverlayClick?: boolean }) => (
      <Drawer
        closeLabel="Close"
        open
        title="Filters"
        onClose={onClose}
        {...props}
      />
    );
    const pressOutside = () => {
      const overlay = screen.getByRole('dialog').parentElement as HTMLElement;
      fireEvent.mouseDown(overlay);
      fireEvent.click(overlay);
    };
    const { rerender } = render(drawer({}));
    pressOutside();
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(drawer({ closeOnOverlayClick: false }));
    pressOutside();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('forwards the ref, className and data attributes to the panel', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Drawer
        ref={ref}
        closeLabel="Close"
        open
        title="Filters"
        onClose={jest.fn()}
        side="start"
        className="custom"
        data-testid="filters"
      />,
    );
    expect(screen.getByTestId('filters')).toBe(ref.current);
    expect(ref.current).toHaveClass('custom');
    expect(ref.current).not.toHaveAttribute('side');
  });
});
