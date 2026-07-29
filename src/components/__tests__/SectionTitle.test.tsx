import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SectionTitle from '../SectionTitle';

describe('SectionTitle', () => {
  it('renders title and subtitle', () => {
    render(<SectionTitle title="Test Title" subtitle="Test subtitle" />);
    expect(screen.getByText('Test Title')).toBeDefined();
    expect(screen.getByText('Test subtitle')).toBeDefined();
  });

  it('renders badge when provided', () => {
    render(<SectionTitle title="Title" subtitle="Sub" badge="Badge" />);
    expect(screen.getByText('Badge')).toBeDefined();
  });

  it('does not render badge when not provided', () => {
    render(<SectionTitle title="Title" subtitle="Sub" />);
    expect(screen.queryByText('Badge')).toBeNull();
  });
});
