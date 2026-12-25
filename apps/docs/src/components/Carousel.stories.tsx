import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import {
  Card,
  Carousel,
  Grid,
  Heading,
  Link,
  Text,
  type CarouselProps,
} from '@thijulio/primitives';

const NAMES = ['Ada', 'Bram', 'Cleo', 'Dax', 'Edie', 'Finn', 'Gus', 'Hana'];

function Slide({ name }: { name: string }) {
  return (
    <Card padding="sm" style={{ inlineSize: '12rem' }}>
      <Link href={`#${name.toLowerCase()}`}>{name}</Link>
    </Card>
  );
}

const meta: Meta<typeof Carousel> = {
  title: 'Components/Carousel',
  component: Carousel,
  args: { previousLabel: 'Previous items', nextLabel: 'Next items' },
  argTypes: {
    previousLabel: { description: 'Accessible name. Required.' },
    nextLabel: { description: 'Accessible name. Required.' },
    gap: { control: 'select', options: [0, 2, 3, 4, 6] },
    itemWidth: {
      control: 'text',
      description: 'Width of every slide of a scroll track.',
    },
    controls: {
      control: 'inline-radio',
      options: ['overlay', 'outside'],
      description:
        'Over the sides of the track, or in a row above it, gone while every slide fits.',
    },
    header: {
      control: false,
      description: 'Above the track; in the row of the outside controls.',
    },
  },
};
export default meta;

type Story = StoryObj<typeof Carousel>;

// Scroll mode: the track scrolls by one view and the controls follow its
// edges.
export const Default: Story = {
  render: (args) => (
    <div style={{ maxInlineSize: '40rem' }}>
      <Carousel {...args}>
        {NAMES.map((name) => (
          <Slide key={name} name={name} />
        ))}
      </Carousel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // At the start edge: aria-disabled (it keeps focus), not native disabled.
    await expect(
      canvas.getByRole('button', { name: 'Previous items' }),
    ).toHaveAttribute('aria-disabled', 'true');
    await expect(
      canvas.getByRole('button', { name: 'Next items' }),
    ).not.toHaveAttribute('aria-disabled');
  },
};

// Paged mode: the caller owns the page and swaps the track content.
function PagedDemo(args: Partial<CarouselProps>) {
  const perPage = 4;
  const pages = Math.ceil(NAMES.length / perPage);
  const [page, setPage] = useState(0);
  const visible = NAMES.slice(page * perPage, (page + 1) * perPage);
  return (
    <Carousel
      previousLabel="Previous items"
      nextLabel="Next items"
      {...args}
      onPrevious={() => setPage((n) => Math.max(0, n - 1))}
      onNext={() => setPage((n) => Math.min(pages - 1, n + 1))}
      previousDisabled={page === 0}
      nextDisabled={page >= pages - 1}
      previousTestId="items-prev"
      nextTestId="items-next"
    >
      <Grid gap={3} columns={{ base: 1, sm: 2, xl: 4 }}>
        {visible.map((name) => (
          <Card key={name} padding="sm">
            <Text size="body-sm" weight="semibold">
              {name}
            </Text>
          </Card>
        ))}
      </Grid>
    </Carousel>
  );
}

export const Paged: Story = {
  render: (args) => <PagedDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('items-prev')).toBeDisabled();
    await expect(canvas.getByText('Ada')).toBeVisible();
    await userEvent.click(canvas.getByTestId('items-next'));
    await expect(canvas.getByText('Edie')).toBeVisible();
    await expect(canvas.queryByText('Ada')).toBeNull();
    await expect(canvas.getByTestId('items-next')).toBeDisabled();
  },
};

const Outside = ({ names }: { names: string[] }) => (
  <div style={{ maxInlineSize: '40rem' }}>
    <Carousel
      previousLabel="Previous items"
      nextLabel="Next items"
      controls="outside"
      itemWidth="min(74%, 12rem)"
      gap={4}
      header={<Heading level={2}>Latest members</Heading>}
    >
      {names.map((name) => (
        <Card key={name} padding="md">
          <Link href={`#${name.toLowerCase()}`}>{name}</Link>
        </Card>
      ))}
    </Carousel>
  </div>
);

// The controls leave the slides clear and share the header's row; the last
// slide in sight is cut, which says there is more.
export const OutsideControls: Story = {
  render: () => <Outside names={NAMES} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', { name: 'Next items' });
    const slide = canvas.getByRole('link', { name: 'Ada' })
      .parentElement as HTMLElement;
    await expect(next.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      slide.getBoundingClientRect().top,
    );
    await expect(slide.getBoundingClientRect().width).toBe(192);
    await userEvent.click(next);
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Previous items' }),
      ).not.toHaveAttribute('aria-disabled'),
    );
  },
};

// The default controls stay centred on the slides, whatever is above them.
export const OverlayWithHeader: Story = {
  render: () => (
    <div style={{ maxInlineSize: '40rem' }}>
      <Carousel
        previousLabel="Previous items"
        nextLabel="Next items"
        itemWidth="12rem"
        header={<Heading level={2}>Latest members</Heading>}
      >
        {NAMES.map((name) => (
          <Card key={name} padding="md">
            {name}
          </Card>
        ))}
      </Carousel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const middle = (element: Element) => {
      const box = element.getBoundingClientRect();
      return box.top + box.height / 2;
    };
    const next = canvas.getByRole('button', { name: 'Next items' });
    const track = canvas.getByText('Ada').parentElement as HTMLElement;
    await expect(Math.abs(middle(next) - middle(track))).toBeLessThan(1);
  },
};

export const EverythingFits: Story = {
  render: () => <Outside names={NAMES.slice(0, 2)} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.queryByRole('button')).toBeNull());
    await expect(canvas.getByRole('heading')).toBeVisible();
  },
};
