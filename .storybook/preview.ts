import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import '../assets/fonts/fonts.css'
import '../src/styles/tokens.css'
import '../src/styles/base.css'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  tags: ['autodocs'],
  parameters: {
    backgrounds: {
      options: {
        page: { name: 'Page', value: 'var(--color-bg-page)' },
        surface: { name: 'Surface', value: 'var(--color-bg-surface)' },
      },
    },
    // The two sizes drawn in Figma. The layout switches at 1280px.
    viewport: {
      options: {
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '1024px' }, type: 'desktop' },
        mobile: { name: 'Mobile', styles: { width: '393px', height: '852px' }, type: 'mobile' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'page' } },
})
