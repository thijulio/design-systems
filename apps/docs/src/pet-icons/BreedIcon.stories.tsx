import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { BREED_NAMES, BreedIcon, breeds } from '@thijulio/pet-icons';
import { Grid, Inline, Stack, Text } from '@thijulio/primitives';
import '@thijulio/pet-icons/styles.css';

const meta: Meta<typeof BreedIcon> = {
  title: 'Components/BreedIcon',
  component: BreedIcon,
  args: { breed: 'golden-retriever', size: 96 },
  argTypes: {
    breed: {
      control: 'select',
      options: BREED_NAMES,
      description: 'Breed from the registry.',
    },
    coat: {
      control: 'text',
      description:
        "Fur colouring. Defaults to the breed's first coat, also when unknown.",
    },
    variant: {
      control: 'inline-radio',
      options: ['color', 'tone', 'line'],
      description:
        '`color` is the full illustration (default); `tone` (shaded) and `line` (outlined) are drawn in currentColor.',
    },
    backdrop: {
      control: 'boolean',
      description:
        'Draws the pastel tile behind the animal, `color` only (default true).',
    },
    size: { description: 'Rendered width and height in px (default 48).' },
    label: {
      control: 'text',
      description:
        'Accessible name. Without it the icon is decorative (`aria-hidden`).',
    },
    strokeWidth: {
      description:
        'Outline width of the `line` variant in viewBox units (0–96). Defaults to one that reads at `size`.',
    },
  },
};
export default meta;

type Story = StoryObj<typeof BreedIcon>;

// Decorative: hidden from assistive technology.
export const Default: Story = {};

// With a label the icon is an image with an accessible name.
export const Labelled: Story = {
  args: { breed: 'siamese', label: 'Siamese cat' },
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', {
      name: 'Siamese cat',
    });
    await expect(icon).not.toHaveAttribute('aria-hidden');
  },
};

export const WithoutBackdrop: Story = { args: { backdrop: false } };

// One colour: inherits the surrounding text tone.
export const Tone: Story = { args: { variant: 'tone' } };
export const Line: Story = { args: { variant: 'line' } };

// Every breed with every coat.
export const Gallery: Story = {
  render: () => (
    <Grid minItemWidth="14rem" gap={5}>
      {BREED_NAMES.map((breed) => (
        <Stack key={breed} gap={1}>
          <Inline gap={2}>
            {Object.keys(breeds[breed].coats).map((coat) => (
              <BreedIcon key={coat} breed={breed} coat={coat} size={64} />
            ))}
          </Inline>
          <Text as="span" size="caption" tone="secondary">
            {breed}
          </Text>
        </Stack>
      ))}
    </Grid>
  ),
};

// The line outline thickens as the icon shrinks.
export const Sizes: Story = {
  render: () => (
    <Stack gap={3}>
      {(['color', 'tone', 'line'] as const).map((variant) => (
        <Inline key={variant} gap={3}>
          {[96, 64, 48, 32, 24].map((size) => (
            <BreedIcon key={size} breed="corgi" variant={variant} size={size} />
          ))}
        </Inline>
      ))}
    </Stack>
  ),
};
