import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import {
  Button,
  Grid,
  Icon,
  IconButton,
  MediaCard,
  MediaCardSkeleton,
  Text,
} from '@thijulio/primitives';
import { paintedContrast } from '../_test/contrast';

interface Place {
  name: string;
  facts: string;
  price: string;
  tint: string;
  sky: string;
  ground: string;
  badge?: string;
}

const PLACES: Place[] = [
  {
    name: 'Harbour loft',
    facts: 'Two rooms, Porto',
    price: '€120',
    tint: '#6a9fb5',
    sky: '#cfe3ea',
    ground: '#6a9fb5',
  },
  {
    name: 'Orchard cabin',
    facts: 'One room, Braga',
    price: '€85',
    tint: '#8aa65a',
    sky: '#eef1d6',
    ground: '#8aa65a',
    badge: 'Last night free',
  },
  {
    name: 'Clay house',
    facts: 'Three rooms, Évora',
    price: '€140',
    tint: '#c98757',
    sky: '#f6e3d2',
    ground: '#c98757',
  },
  {
    name: 'The old lighthouse keeper’s house',
    facts: 'Four rooms, Cabo Mondego',
    price: '€210',
    tint: '#9a86b8',
    sky: '#e6dff0',
    ground: '#9a86b8',
  },
];

/** A drawn landscape, so the stories load nothing. */
const Landscape = ({ place }: { place: Place }) => (
  <svg
    viewBox="0 0 120 100"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label={`Hills near ${place.name}`}
  >
    <rect width="120" height="100" fill={place.sky} />
    <circle cx="88" cy="30" r="11" fill="#fff" opacity="0.8" />
    <path d="M0 70 Q30 44 62 68 T120 58 V100 H0Z" fill={place.ground} />
    <path
      d="M0 86 Q40 66 74 84 T120 80 V100 H0Z"
      fill="#26241f"
      opacity="0.25"
    />
  </svg>
);

const PlaceCard = ({ place }: { place: Place }) => {
  const [saved, setSaved] = useState(false);
  return (
    <MediaCard
      interactive
      tint={place.tint}
      media={<Landscape place={place} />}
      badge={place.badge}
      action={
        <IconButton
          label={`Save ${place.name}`}
          icon={<Icon name="bookmark" />}
          variant="secondary"
          aria-pressed={saved}
          onClick={() => setSaved((value) => !value)}
        />
      }
      title={<a href={`#${encodeURIComponent(place.name)}`}>{place.name}</a>}
      description={place.facts}
      footer={
        <>
          <Text as="span" weight="bold">
            {place.price}
          </Text>
          <Button
            variant="link"
            size="sm"
            aria-label={`Similar to ${place.name}`}
          >
            Similar
          </Button>
        </>
      }
    />
  );
};

const meta: Meta<typeof MediaCard> = {
  title: 'Components/MediaCard',
  component: MediaCard,
  argTypes: {
    media: {
      control: false,
      description: 'The image or video, with its own alt and focal point.',
    },
    mediaRatio: {
      control: 'inline-radio',
      options: ['6/5', '1/1', '4/3'],
      description: 'Shape of the frame, held while the image loads.',
    },
    badge: { description: 'Short text over the start corner of the image.' },
    action: {
      control: false,
      description: 'One control over the end corner, outside the link.',
    },
    title: { description: 'Put the link here: it covers the whole card.' },
    headingLevel: {
      control: 'select',
      options: [2, 3, 4, 5, 6],
      description: 'Outline level of the title (default 3).',
    },
    description: { description: 'Soft line under the title.' },
    children: {
      control: false,
      description: 'The rest of the text. It lies under the link.',
    },
    footer: {
      control: false,
      description: 'Last row; its controls stay outside the link.',
    },
    tint: {
      control: 'color',
      description: 'Colour to tint the card with. Neutral without it.',
    },
    interactive: { description: 'Lift on hover.' },
  },
};
export default meta;

type Story = StoryObj<typeof MediaCard>;

// The link in the title takes a press anywhere on the card, except on the
// controls that sit over it.
export const Default: Story = {
  render: () => (
    <div style={{ inlineSize: '17.75rem' }}>
      <PlaceCard place={PLACES[1]} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('article');
    const link = within(card).getByRole('link', { name: 'Orchard cabin' });
    const save = within(card).getByRole('button', {
      name: 'Save Orchard cabin',
    });
    const similar = within(card).getByRole('button', {
      name: 'Similar to Orchard cabin',
    });
    const at = (element: Element) => {
      const box = element.getBoundingClientRect();
      return element.ownerDocument.elementFromPoint(
        box.left + box.width / 2,
        box.top + box.height / 2,
      );
    };
    await expect(link.contains(at(within(card).getByRole('img')))).toBe(true);
    await expect(link.contains(at(within(card).getByText('€85')))).toBe(true);
    await expect(save.contains(at(save))).toBe(true);
    await expect(similar.contains(at(similar))).toBe(true);
    await userEvent.click(save);
    await expect(save).toHaveAttribute('aria-pressed', 'true');
    // Keyboard: the link, then the controls in reading order.
    link.focus();
    await userEvent.tab();
    await expect(similar).toHaveFocus();
    await userEvent.tab();
    await expect(save).toHaveFocus();
  },
};

// The extremes a tint can take. The description, the softest text, stays
// readable where the paper is deepest.
export const ExtremeTints: Story = {
  render: () => (
    <Grid gap={5} columns={{ base: 2, lg: 4 }}>
      {['#000000', '#ffffff', '#0000ff', '#ffff00'].map((tint) => (
        <MediaCard
          key={tint}
          tint={tint}
          media={<Landscape place={PLACES[0]} />}
          title="Harbour loft"
          description="Two rooms, Porto"
        />
      ))}
    </Grid>
  ),
  play: async ({ canvasElement }) => {
    for (const card of within(canvasElement).getAllByRole('article')) {
      const paper = getComputedStyle(
        within(card).getByRole('img').parentElement as HTMLElement,
      ).backgroundColor;
      const text = getComputedStyle(
        within(card).getByText('Two rooms, Porto'),
      ).color;
      await expect(paintedContrast(text, paper)).toBeGreaterThanOrEqual(4.5);
    }
  },
};

export const InAGrid: Story = {
  render: () => (
    <Grid gap={5} columns={{ base: 2, lg: 4 }}>
      {PLACES.map((place) => (
        <PlaceCard key={place.name} place={place} />
      ))}
    </Grid>
  ),
};

// Without a tint the paper is neutral; without the optional parts, short.
export const Neutral: Story = {
  render: () => (
    <div style={{ inlineSize: '17.75rem' }}>
      <MediaCard
        media={<Landscape place={PLACES[0]} />}
        title="Harbour loft"
        description="Two rooms, Porto"
      />
    </div>
  ),
};

// Two to a phone's row: the image takes the whole width and the text tightens.
export const Narrow: Story = {
  render: () => (
    <div style={{ inlineSize: '20rem' }}>
      <Grid gap={3} columns={2}>
        {PLACES.slice(1, 3).map((place) => (
          <PlaceCard key={place.name} place={place} />
        ))}
      </Grid>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getAllByRole('article')[0];
    const image = within(card).getByRole('img');
    await expect(image.getBoundingClientRect().width).toBeCloseTo(
      card.getBoundingClientRect().width,
      0,
    );
  },
};

export const Loading: Story = {
  render: () => (
    <Grid gap={5} columns={{ base: 2, lg: 4 }}>
      {PLACES.map((place) => (
        <MediaCardSkeleton key={place.name} />
      ))}
    </Grid>
  ),
};
