import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  Link,
  NavItem,
  NavList,
  SiteHeader,
  Text,
  type SiteHeaderProps,
} from '@thijulio/primitives';
import { contrastRatio } from '../_test/contrast';

const PAGES = ['Overview', 'Pricing', 'Guides'];

const links = PAGES.map((page, index) => (
  <NavItem
    key={page}
    href={`#${page.toLowerCase()}`}
    current={index === 0}
    // Followed for real, it would leave the page the tests share.
    onClick={(event) => event.preventDefault()}
  >
    {page}
  </NavItem>
));

const meta: Meta<typeof SiteHeader> = {
  title: 'Components/SiteHeader',
  component: SiteHeader,
  parameters: { layout: 'fullscreen' },
  args: { menuLabel: 'Menu', closeMenuLabel: 'Close', sticky: false },
  argTypes: {
    logo: { control: false, description: 'The brand, already a link.' },
    navigation: {
      control: false,
      description: 'Shown in the bar from lg, usually a NavList.',
    },
    actions: {
      control: false,
      description: 'End of the bar at every width.',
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
    closeMenuLabel: {
      description: 'Accessible name of the close control (no default copy).',
    },
    sticky: {
      control: 'boolean',
      description: 'Keeps the bar at the top while the page scrolls.',
    },
  },
};
export default meta;

type Story = StoryObj<typeof SiteHeader>;

const Header = (args: Partial<SiteHeaderProps>) => {
  const [open, setOpen] = useState(false);
  return (
    <SiteHeader
      menuLabel="Menu"
      closeMenuLabel="Close"
      {...args}
      logo={<Link href="#home">Acme</Link>}
      navigation={
        <NavList aria-label="Main" gap={6}>
          {links}
        </NavList>
      }
      actions={
        <Button href="#sign-in" variant="secondary" size="sm">
          Sign in
        </Button>
      }
      menu={
        <NavList
          aria-label="Main"
          orientation="vertical"
          variant="block"
          gap={1}
        >
          {links}
        </NavList>
      }
      menuOpen={open}
      onMenuOpenChange={setOpen}
    />
  );
};

// One landmark, one navigation: from lg the links are in the bar, below it
// they are behind the menu button, which a followed link closes.
export const Default: Story = {
  render: (args) => <Header {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    if (window.matchMedia('(min-width: 64rem)').matches) {
      await expect(
        canvas.getByRole('navigation', { name: 'Main' }),
      ).toBeVisible();
      await expect(canvas.queryByRole('button', { name: 'Menu' })).toBeNull();
      return;
    }
    await expect(canvas.queryByRole('navigation')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Menu' }));
    const menu = await page.findByRole('dialog', { name: 'Menu' });
    // The current page stands out from the panel it is listed on.
    const current = within(menu).getByRole('link', { name: 'Overview' });
    const { color, backgroundColor } = getComputedStyle(current);
    await expect(backgroundColor).not.toBe(
      getComputedStyle(menu).backgroundColor,
    );
    await expect(contrastRatio(color, backgroundColor)).toBeGreaterThanOrEqual(
      4.5,
    );
    await userEvent.click(within(menu).getByRole('link', { name: 'Guides' }));
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
  },
};

// The menu as a phone shows it, whatever the width of the canvas.
export const Phone: Story = {
  render: (args) => <Header {...args} />,
  globals: { viewport: { value: 'mobile1' } },
  play: Default.play,
};

export const Sticky: Story = {
  args: { sticky: true },
  render: (args) => (
    <>
      <Header {...args} />
      <div style={{ padding: 'var(--ds-space-6)' }}>
        {Array.from({ length: 40 }, (_, index) => (
          <Text key={index}>Scroll the page: the bar stays.</Text>
        ))}
      </div>
    </>
  ),
};
