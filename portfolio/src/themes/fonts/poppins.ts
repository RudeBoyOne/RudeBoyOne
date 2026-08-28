import type { FontScheme } from '../types';

export const poppinsFont: FontScheme = {
  name: 'poppins',
  label: 'Poppins + Source Sans',
  heading: 'Poppins, sans-serif',
  body: 'Source Sans 3 Variable, sans-serif',
  import: `
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap');
  `,
};