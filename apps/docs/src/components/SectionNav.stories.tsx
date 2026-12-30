import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  Link,
  NavItem,
  NavList,
  SectionNav,
  Stack,
  Text,
} from '@thijulio/primitives';

const PAGES = [
  'Overview',
  'Programme',
  'Speakers',
  'Tickets',
  'Venue',
  'Partners',
  'Questions',
];

const meta: Meta<typeof SectionNav> = {
  title: 'Components/SectionNav',
  component: SectionNav,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    'aria-label': {
      control: 'text',
      description: 'Names the landmark. Required: no default copy.',
    },
    children: {
      control: false,
      description: 'NavItems, each a link to its own address.',
    },
    identity: {
      control: false,
      description:
        'Whose sections these are. From lg it shows once the bar is stuck; without items, always.',
    },
    action: {
      control: false,
      description:
        'Pinned at the end from lg; below it, last in the scrolling row.',
    },
    menu: {
      control: false,
      description: 'Content of the menu drawer, opened by a button below lg.',
    },
    menuFooter: {
      control: false,
      description: 'Pinned under the scrolling menu.',
    },
    menuOpen: {
      control: false,
      description: 'Whether the menu drawer is shown (controlled).',
    },
    onMenuOpenChange: {
      description:
        'Called by the menu button, the close control, Escape, a press outside the drawer, a followed link, and when the screen grows to lg.',
    },
    menuLabel: {
      description: 'Names the menu button and titles the drawer.',
    },
    menuText: { description: 'Short visible text of the menu button.' },
    closeMenuLabel: {
      description: 'Accessible name of the close control (no default copy).',
    },
  },
};
export default meta;

type Story = StoryObj<typeof SectionNav>;

const ConferenceNav = ({ className }: { className?: string }) => {
  const [current, setCurrent] = useState('Overview');
  const [open, setOpen] = useState(false);
  const items = PAGES.map((page) => (
    <NavItem
      key={page}
      href={`#${page.toLowerCase()}`}
      current={page === current}
      onClick={(event) => {
        event.preventDefault();
        setCurrent(page);
      }}
    >
      {page}
    </NavItem>
  ));
  return (
    <SectionNav
      aria-label="Field Notes 2027"
      className={className}
      identity={<Link href="#overview">Field Notes 2027</Link>}
      action={
        <Button href="#register" size="sm">
          Register
        </Button>
      }
      menu={
        <NavList
          aria-label="All sections"
          orientation="vertical"
          variant="block"
          gap={1}
        >
          {items}
        </NavList>
      }
      menuOpen={open}
      onMenuOpenChange={setOpen}
      menuLabel="All sections"
      menuText="All"
      closeMenuLabel="Close"
    >
      {items}
    </SectionNav>
  );
};

// The indicator slides to the item that becomes current and the row brings it
// to the middle; the item says so itself, through `aria-current`.
export const Default: Story = {
  render: () => <ConferenceNav />,
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Field Notes 2027',
    });
    const link = within(nav).getByRole('link', { name: 'Tickets' });
    await userEvent.click(link);
    await expect(link).toHaveAttribute('aria-current', 'page');
    const indicator = nav.querySelector('[aria-hidden="true"]:not(svg)');
    await waitFor(() => {
      const drawn = (indicator as Element).getBoundingClientRect();
      const box = link.getBoundingClientRect();
      expect(Math.abs(drawn.left - box.left)).toBeLessThan(1);
      expect(Math.abs(drawn.width - box.width)).toBeLessThan(1);
    });
    // It is only drawn: the pointer still reaches the link.
    const box = link.getBoundingClientRect();
    const hit = canvasElement.ownerDocument.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );
    await expect(link.contains(hit)).toBe(true);
  },
};

// The row clips what leaves it, so the action needs room for its focus ring
// (2px wide, 2px away) on every side but the one towards the items.
export const ActionFocusRing: Story = {
  render: () => <ConferenceNav />,
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation');
    const action = within(nav).getByRole('link', { name: 'Register' });
    const row = within(nav).getByRole('list').parentElement as HTMLElement;
    row.scrollLeft = row.scrollWidth;
    const box = action.getBoundingClientRect();
    const clip = row.getBoundingClientRect();
    await expect(box.top - clip.top).toBeGreaterThanOrEqual(4);
    await expect(clip.bottom - box.bottom).toBeGreaterThanOrEqual(4);
    await expect(clip.right - box.right).toBeGreaterThanOrEqual(4);
  },
};

// Held at the top of the page while it scrolls. From lg the name joins in.
export const Sticky: Story = {
  render: () => (
    <>
      <div style={{ blockSize: '12rem' }} />
      <ConferenceNav />
      <div style={{ blockSize: '200vh' }} />
    </>
  ),
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation');
    const view = canvasElement.ownerDocument.defaultView as Window;
    const name = within(nav).getByText('Field Notes 2027');
    await expect(name).not.toBeVisible();
    view.scrollTo(0, 600);
    await waitFor(() => expect(nav.getBoundingClientRect().top).toBe(0));
    if (view.matchMedia('(min-width: 64rem)').matches) {
      await waitFor(() => expect(name).toBeVisible());
    }
    view.scrollTo(0, 0);
    await waitFor(() => expect(name).not.toBeVisible());
  },
};

// A page with one section keeps the bar for its name and its action.
export const WithoutItems: Story = {
  render: () => (
    <SectionNav
      aria-label="Field Notes 2027"
      identity={<Link href="#overview">Field Notes 2027</Link>}
      action={
        <Button href="#register" size="sm">
          Register
        </Button>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const nav = within(within(canvasElement).getByRole('navigation'));
    await expect(
      nav.getByRole('link', { name: 'Field Notes 2027' }),
    ).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Register' })).toBeVisible();
    await expect(nav.queryByRole('list')).toBeNull();
  },
};

// Each section can wear its own colours: three variables on the bar.
export const Coloured: Story = {
  render: () => (
    <Stack gap={4}>
      <style>{`.section-nav-inverse {
        --ds-section-nav-bg: var(--ds-surface-inverse);
        --ds-section-nav-fg: var(--ds-text-inverse);
        --ds-section-nav-fg-soft: var(--ds-text-inverse);
      }`}</style>
      <ConferenceNav className="section-nav-inverse" />
      <Text>Set on the bar, so everything in it follows.</Text>
    </Stack>
  ),
};
