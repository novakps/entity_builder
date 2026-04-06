import type { Meta, StoryObj } from '@storybook/react';
import EntityBuilderForm from './EntityBuilderForm';

const meta = {
  title: 'Forms/EntityBuilderForm',
  component: EntityBuilderForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ minWidth: '900px', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EntityBuilderForm>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Entity Builder Form with ADC entity type and two child entities.
 * The form includes pre-filled read-only fields for Function Type and Entity Type.
 */
export const Default: Story = {};

/**
 * Compact width variant of the form
 */
export const CompactWidth: Story = {
  decorators: [
    (Story) => (
      <div style={{ minWidth: '700px', maxWidth: '700px', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Wide layout variant for larger screens
 */
export const WideLayout: Story = {
  decorators: [
    (Story) => (
      <div style={{ minWidth: '1200px', maxWidth: '1200px', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Form with minimal padding for embedded use cases
 */
export const Embedded: Story = {
  decorators: [
    (Story) => (
      <div style={{ minWidth: '900px', padding: '0' }}>
        <Story />
      </div>
    ),
  ],
};
