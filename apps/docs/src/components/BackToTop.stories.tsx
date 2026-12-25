import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { BackToTop, Heading, Stack, Text } from '@thijulio/primitives';

// Over three screens tall on a large monitor, so the button always shows.
const PARAGRAPHS = Array.from({ length: 150 }, (_, index) => index + 1);

const meta: Meta<typeof BackToTop> = {
  title: 'Components/BackToTop',
  component: BackToTop,
  args: { label: 'Back to top', focusTargetId: 'story-main' },
  argTypes: {
    label: {
      control: 'text',
      description: 'Accessible name. Required: there is no default copy.',
    },
    focusTargetId: {
      control: 'text',
      description: '`id` of the element that takes focus at the top.',
    },
    screens: {
      control: 'number',
      description: 'Viewport heights to scroll before the button shows.',
    },
  },
  // It follows the scroll of the window, so the docs page gives it its own.
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '24rem' } },
  },
  render: (args) => (
    <>
      <main id="story-main">
        <Stack gap={4}>
          <Heading level={1}>A long page</Heading>
          {PARAGRAPHS.map((paragraph) => (
            <Text key={paragraph}>
              Paragraph {paragraph}: scroll two screens down.
            </Text>
          ))}
        </Stack>
      </main>
      <BackToTop {...args} />
    </>
  ),
};
export default meta;

type Story = StoryObj<typeof BackToTop>;

// Scroll down to reveal the button; activating it moves focus to the landmark.
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button')).toBeNull();
    window.scrollTo(0, document.documentElement.scrollHeight);
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Back to top' }),
    );
    await expect(canvas.getByRole('main')).toHaveFocus();
    await waitFor(() => expect(canvas.queryByRole('button')).toBeNull());
  },
};

// A bar the page fixes at the bottom: the button sits above it by its height.
export const AboveABottomBar: Story = {
  decorators: [
    (Story) => (
      <div style={{ '--ds-back-to-top-offset': '4rem' } as CSSProperties}>
        <Story />
        <div
          style={{
            position: 'fixed',
            inset: 'auto 0 0',
            blockSize: '4rem',
            background: 'var(--ds-surface-sunken)',
          }}
        />
      </div>
    ),
  ],
};
