import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  Drawer,
  Fieldset,
  Inline,
  Text,
  type DrawerSide,
} from '@thijulio/primitives';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  argTypes: {
    open: { description: 'Whether the drawer is shown (controlled).' },
    onClose: {
      description:
        'Called by the close control, on Escape and on a press outside.',
    },
    title: { description: 'Visible title; names the drawer.' },
    description: {
      description: 'Line under the title; describes the drawer.',
    },
    footer: { description: 'Actions row, pinned under the scrolling body.' },
    side: {
      control: 'inline-radio',
      options: ['start', 'end'],
      description: 'Inline edge the panel is attached to.',
    },
    closeOnOverlayClick: {
      control: 'boolean',
      description: 'Close on a press outside the panel (default true).',
    },
    closeLabel: {
      description: 'Accessible name of the close control (no default copy).',
    },
  },
};
export default meta;

type Story = StoryObj<typeof Drawer>;

const FiltersDrawer = ({ side = 'end' }: { side?: DrawerSide }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>All filters</Button>
      <Drawer
        open={open}
        onClose={close}
        side={side}
        title="All filters"
        closeLabel="Close"
        footer={
          <Inline gap={2} justify="end">
            <Button variant="secondary" onClick={close}>
              Clear
            </Button>
            <Button onClick={close}>Show results</Button>
          </Inline>
        }
      >
        <Fieldset legend="Availability">
          <Text>Filter controls go here.</Text>
        </Fieldset>
      </Drawer>
    </>
  );
};

// The Dialog's behaviour, drawn on the edge: focus moves in on open, Escape
// closes, focus goes back to the opener, and the panel fills the height.
export const Default: Story = {
  render: () => <FiltersDrawer />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const opener = within(canvasElement).getByRole('button', {
      name: 'All filters',
    });
    await userEvent.click(opener);
    const drawer = await page.findByRole('dialog', { name: 'All filters' });
    await waitFor(() =>
      expect(
        within(drawer).getByRole('button', { name: 'Close' }),
      ).toHaveFocus(),
    );
    await waitFor(() => {
      const box = drawer.getBoundingClientRect();
      expect(box.height).toBe(window.innerHeight);
      expect(box.right).toBe(document.documentElement.clientWidth);
    });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    await expect(opener).toHaveFocus();
  },
};

// The page behind it is dimmed, not dead: a press there closes the drawer.
export const PressOutside: Story = {
  render: () => <FiltersDrawer />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'All filters' }),
    );
    const drawer = await page.findByRole('dialog', { name: 'All filters' });
    await userEvent.click(drawer);
    // It fades in, so wait for it rather than read its first frame.
    await waitFor(() => expect(drawer).toBeVisible());
    await userEvent.click(drawer.parentElement as HTMLElement);
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
  },
};

export const Start: Story = { render: () => <FiltersDrawer side="start" /> };
