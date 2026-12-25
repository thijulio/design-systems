import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { GLYPH_NAMES, GlyphIcon } from '@thijulio/pet-icons';
import { Grid, Inline, Text } from '@thijulio/primitives';
import '@thijulio/pet-icons/styles.css';

const meta: Meta<typeof GlyphIcon> = {
  title: 'Components/GlyphIcon',
  component: GlyphIcon,
  args: { name: 'paw', size: 32 },
  argTypes: {
    name: {
      control: 'select',
      options: GLYPH_NAMES,
      description: 'Glyph from the registry.',
    },
    variant: {
      control: 'inline-radio',
      options: ['line', 'duotone', 'solid'],
      description:
        '`line` is an outline (default), `duotone` adds an accent tint (`--ds-pet-icon-accent`), `solid` is filled. All inherit currentColor.',
    },
    size: { description: 'Rendered width and height in px (default 20).' },
    label: {
      control: 'text',
      description:
        'Accessible name. Without it the icon is decorative (`aria-hidden`).',
    },
    strokeWidth: {
      description:
        'Stroke width in viewBox units (0–24). Defaults to one that reads at `size`.',
    },
  },
};
export default meta;

type Story = StoryObj<typeof GlyphIcon>;

// Decorative: hidden from assistive technology.
export const Default: Story = {};

// With a label the icon is an image with an accessible name.
export const Labelled: Story = {
  args: { name: 'vaccine', label: 'Vaccinated' },
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Vaccinated' });
    await expect(icon).not.toHaveAttribute('aria-hidden');
  },
};

export const Duotone: Story = { args: { variant: 'duotone' } };
export const Solid: Story = { args: { variant: 'solid' } };

// Every glyph as line, duotone and solid.
export const Gallery: Story = {
  render: () => (
    <Grid minItemWidth="13rem" gap={4}>
      {GLYPH_NAMES.map((name) => (
        <Inline key={name} gap={2}>
          <GlyphIcon name={name} size={24} />
          <GlyphIcon name={name} size={24} variant="duotone" />
          <GlyphIcon name={name} size={24} variant="solid" />
          <Text as="span" size="caption" tone="secondary">
            {name}
          </Text>
        </Inline>
      ))}
    </Grid>
  ),
};
