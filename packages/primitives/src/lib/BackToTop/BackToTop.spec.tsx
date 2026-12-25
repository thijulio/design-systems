import { createRef, type MouseEvent } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { BackToTop } from './BackToTop';
import styles from './BackToTop.module.css';

const setScroll = (screens: number) =>
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    value: window.innerHeight * screens,
  });

const scrollDown = (screens: number) => {
  setScroll(screens);
  fireEvent.scroll(window);
};

const button = () => screen.queryByRole('button', { name: 'Back to top' });

const renderPage = (main = <main id="main-content">Content</main>) =>
  render(
    <>
      {main}
      <BackToTop label="Back to top" focusTargetId="main-content" />
    </>,
  );

describe('BackToTop', () => {
  let scrollTo: jest.SpyInstance;

  beforeEach(() => {
    setScroll(0);
    scrollTo = jest
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => undefined);
  });

  afterEach(() => {
    scrollTo.mockRestore();
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('shows two screens down and hides near the top', () => {
    renderPage();
    expect(button()).toBeNull();
    scrollDown(1.9);
    expect(button()).toBeNull();
    scrollDown(2);
    expect(button()).toBeInTheDocument();
    scrollDown(1.1);
    expect(button()).toBeInTheDocument();
    scrollDown(0.9);
    expect(button()).toBeNull();
  });

  it('shows at once on a page that opens already scrolled', () => {
    setScroll(3);
    renderPage();
    expect(button()).toBeInTheDocument();
  });

  it('takes another limit through screens', () => {
    setScroll(3);
    render(<BackToTop label="Back to top" focusTargetId="main" screens={4} />);
    expect(button()).toBeNull();
    scrollDown(4);
    expect(button()).toBeInTheDocument();
  });

  it('scrolls to the top and moves focus to the target', () => {
    setScroll(3);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(screen.getByRole('main')).toHaveFocus();
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
  });

  it('keeps a tabindex the target already has', () => {
    setScroll(3);
    renderPage(
      <main id="main-content" tabIndex={0}>
        Content
      </main>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '0');
  });

  it('jumps to the top for a reader who asks for less motion', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: () => ({ matches: true }),
    });
    setScroll(3);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });

  it('lets a handler opt out with preventDefault', () => {
    setScroll(3);
    render(
      <BackToTop
        label="Back to top"
        focusTargetId="main"
        onClick={(event: MouseEvent) => event.preventDefault()}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('passes other attributes and forwards ref', () => {
    const ref = createRef<HTMLButtonElement>();
    setScroll(3);
    render(
      <BackToTop
        ref={ref}
        label="Back to top"
        focusTargetId="main"
        data-testid="top"
        className="extra"
      />,
    );
    expect(ref.current).toBe(screen.getByTestId('top'));
    expect(ref.current).toHaveClass('extra', styles.backToTop);
  });
});
