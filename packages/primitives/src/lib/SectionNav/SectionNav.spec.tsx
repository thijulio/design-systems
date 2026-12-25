import { createRef, useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { NavItem } from '../NavList/NavList';
import { SectionNav } from './SectionNav';
import styles from './SectionNav.module.css';

const PAGES = ['Overview', 'Team', 'Pricing'];

const items = (current?: string) =>
  PAGES.map((page) => (
    <NavItem
      key={page}
      href={`#${page.toLowerCase()}`}
      current={page === current}
    >
      {page}
    </NavItem>
  ));

const WithMenu = () => {
  const [open, setOpen] = useState(false);
  return (
    <SectionNav
      aria-label="Acme"
      menu={<a href="#team">Team, in the menu</a>}
      menuFooter={<a href="#legal">Legal</a>}
      menuOpen={open}
      onMenuOpenChange={setOpen}
      menuLabel="All sections"
      menuText="All"
      closeMenuLabel="Close"
    >
      {items('Overview')}
    </SectionNav>
  );
};

/** Each item 100px wide, in a row; the track shows 150px. */
function stubLayout() {
  jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
  jest
    .spyOn(HTMLElement.prototype, 'offsetLeft', 'get')
    .mockImplementation(function (this: HTMLElement) {
      return PAGES.indexOf(this.textContent ?? '') * 100;
    });
  jest.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(150);
}

const track = () => screen.getByRole('list').parentElement as HTMLElement;
const indicator = () => track().querySelector(`.${styles.indicator}`);

describe('SectionNav', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('is a named navigation with a list of its items', () => {
    render(<SectionNav aria-label="Acme">{items('Team')}</SectionNav>);
    const nav = within(screen.getByRole('navigation', { name: 'Acme' }));
    expect(nav.getAllByRole('listitem')).toHaveLength(3);
    expect(nav.getByRole('link', { name: 'Team' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('keeps the action in the navigation, after the items', () => {
    render(
      <SectionNav aria-label="Acme" action={<a href="#contact">Contact</a>}>
        {items()}
      </SectionNav>,
    );
    expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual(
      [...PAGES, 'Contact'],
    );
  });

  it('shows only the identity and the action when it has no items', () => {
    render(
      <SectionNav
        aria-label="Acme"
        identity={<a href="#top">Acme</a>}
        action={<a href="#contact">Contact</a>}
      />,
    );
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByText('Acme').parentElement).toHaveClass(
      styles.identityShown,
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
  });

  describe('current item', () => {
    it('draws the indicator under it and brings it to the middle', () => {
      stubLayout();
      render(<SectionNav aria-label="Acme">{items('Team')}</SectionNav>);
      expect(indicator()).toHaveStyle({
        '--ds-section-nav-x': '100px',
        '--ds-section-nav-width': '100px',
      });
      // Its middle, 150, lands on the middle of the 150px track.
      expect(track().scrollLeft).toBe(75);
    });

    // A router link re-renders on its own, without the nav around it.
    it('follows an aria-current set without a render of the nav', async () => {
      stubLayout();
      render(<SectionNav aria-label="Acme">{items('Overview')}</SectionNav>);
      await act(async () => {
        screen.getByText('Overview').removeAttribute('aria-current');
        screen.getByText('Pricing').setAttribute('aria-current', 'page');
      });
      expect(indicator()).toHaveStyle({ '--ds-section-nav-x': '200px' });
    });

    it('draws no indicator when no item is current', () => {
      stubLayout();
      render(<SectionNav aria-label="Acme">{items()}</SectionNav>);
      expect(indicator()).toBeNull();
    });
  });

  it('shows the identity once the bar is stuck to the top', () => {
    let notify: IntersectionObserverCallback = () => undefined;
    const original = window.IntersectionObserver;
    window.IntersectionObserver = class {
      constructor(callback: IntersectionObserverCallback) {
        notify = callback;
      }
      observe = () => undefined;
      disconnect = () => undefined;
    } as unknown as typeof IntersectionObserver;
    const report = (ratio: number, top: number) =>
      act(() => {
        notify(
          [
            {
              intersectionRatio: ratio,
              boundingClientRect: { top },
            } as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        );
      });
    render(
      <SectionNav aria-label="Acme" identity={<a href="#top">Acme</a>}>
        {items()}
      </SectionNav>,
    );
    const identity = screen.getByText('Acme').parentElement;
    expect(identity).not.toHaveClass(styles.identityShown);
    // Half below the fold is not stuck.
    report(0.5, 700);
    expect(identity).not.toHaveClass(styles.identityShown);
    report(0.98, 0);
    expect(identity).toHaveClass(styles.identityShown);
    report(1, 40);
    expect(identity).not.toHaveClass(styles.identityShown);
    window.IntersectionObserver = original;
  });

  describe('menu', () => {
    const openMenu = () => {
      const button = screen.getByRole('button', { name: 'All sections' });
      button.focus();
      fireEvent.click(button);
      return button;
    };

    it('has no menu button without a menu', () => {
      render(<SectionNav aria-label="Acme">{items()}</SectionNav>);
      expect(screen.queryByRole('button')).toBeNull();
    });

    it('opens the menu from a button that shows the short text', () => {
      render(<WithMenu />);
      expect(screen.getByRole('button')).toHaveTextContent('All');
      const button = openMenu();
      expect(button).toHaveAttribute('aria-expanded', 'true');
      const menu = within(screen.getByRole('dialog', { name: 'All sections' }));
      expect(menu.getByRole('link', { name: 'Legal' })).toBeInTheDocument();
    });

    it('closes when a link in it is followed', () => {
      render(<WithMenu />);
      openMenu();
      fireEvent.click(screen.getByRole('link', { name: 'Team, in the menu' }));
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('forwards the ref, className and data attributes to the nav', () => {
    const ref = createRef<HTMLElement>();
    render(
      <SectionNav
        ref={ref}
        aria-label="Acme"
        className="custom"
        data-testid="bar"
      />,
    );
    expect(ref.current).toBe(screen.getByRole('navigation'));
    expect(ref.current).toHaveClass('custom');
    expect(ref.current).toHaveAttribute('data-testid', 'bar');
  });
});
