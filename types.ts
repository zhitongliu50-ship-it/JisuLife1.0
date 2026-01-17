
export enum PageId {
  COVER = 'cover',
  TOC = 'toc',
  PRODUCTS = 'products',
  SHOOTING = 'shooting',
  POSTING = 'posting',
  APPENDIX = 'appendix'
}

export interface Product {
  id: string;
  name: string;
  isNew?: boolean;
  image: string;
  usp: string[];
  features: string[];
}
