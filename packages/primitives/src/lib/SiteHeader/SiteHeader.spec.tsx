import { createRef, useState, type ComponentProps } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { SiteHeader } from './SiteHeader';

const Header = (props: Partial<ComponentProps<typeof SiteHeader>>) => {
  const [open, setOpen] = useState(false);
  return (
    <SiteHeader
      logo={<a href="#home">Acme</a>}
      navigation={<nav aria-label="Main">Bar links</nav>}
      actions={<a href="#sign-in">Sign in</a>}
      menu={
        <>
          <a href="#docs">Docs</a>
          <button type="button">Expand</button>
        </>
      }
      menuFooter={<a href="#account">Account</a>}
      menuLabel="Menu"
      closeMenuLabel="Close"
      menuOpen={open}
      onMenuOpenChange={setOpen}
      {...props}
    />
  );
};

const openMenu = () => {
  const button = screen.getByRole('button', { name: 'Menu' });
  button.focus();
  fireEvent.click(button);
  return button;
};

const menu = () => screen.queryByRole('dialog', { name: 'Menu' });

describe('SiteHeader', () => {
  test('is the banner, with the logo, the navigation and the actions', () => {
    render(<Header />);
    const banner = within(screen.getByRole('banner'));
    expect(banner.getByRole('link', { name: 'Acme' })).toBeInTheDocument();
    expect(
      banner.getByRole('navigation', { name: 'Main' }),
    ).toBeInTheDocument();
    expect(banner.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
  });

  test('opens the menu from a button that announces its state', () => {
    render(<Header />);
    expect(menu()).toBeNull();
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    const button = openMenu();

    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    const drawer = within(screen.getByRole('dialog', { name: 'Menu' }));
    expect(drawer.getByRole('link', { name: 'Docs' })).toBeInTheDocument();
    expect(drawer.getByRole('link', { name: 'Account' })).toBeInTheDocument();
  });

  test('closes the menu on Escape and hands focus back to the button', () => {
    render(<Header />);
    const button = openMenu();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menu()).toBeNull();
    expect(button).toHaveFocus();
  });

  test.each(['Docs', 'Account'])(
    'closes the menu when %s is followed',
    (name) => {
      render(<Header />);
      openMenu();
      fireEvent.click(screen.getByRole('link', { name }));
      expect(menu()).toBeNull();
    },
  );

  test('stays open for a link opened in another tab and for a button', () => {
    render(<Header />);
    openMenu();
    fireEvent.click(screen.getByRole('link', { name: 'Docs' }), {
      metaKey: true,
    });
    fireEvent.click(screen.getByRole('button', { name: 'Expand' }));
    expect(menu()).toBeInTheDocument();
  });

  describe('when the screen grows to lg', () => {
    const original = window.matchMedia;
    afterEach(() => {
      window.matchMedia = original;
    });

    test('closes the menu, whose button is no longer shown', () => {
      const query = Object.assign(new EventTarget(), { matches: false });
      window.matchMedia = () => query as unknown as MediaQueryList;
      render(<Header />);
      openMenu();

      query.matches = true;
      act(() => {
        query.dispatchEvent(new Event('change'));
      });

      expect(menu()).toBeNull();
    });
  });

  test('forwards the ref, className and data attributes to the header', () => {
    const ref = createRef<HTMLElement>();
    render(<Header ref={ref} className="custom" data-testid="top" sticky />);
    expect(ref.current).toBe(screen.getByRole('banner'));
    expect(ref.current).toHaveClass('custom');
    expect(ref.current).toHaveAttribute('data-testid', 'top');
    expect(ref.current).not.toHaveAttribute('sticky');
  });
});
