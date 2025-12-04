export interface Slide {
  id: number;
  imageURL: string;
  title?: string;
  text?: string;
}

export interface Category {
  id: number;
  title: string;
  mainImageURL: string;
  route: string;
}

export interface ReviewSlide {
  id: number;
  imageURL: string;
}

export interface Filling {
  id: number;
  title: string;
  text: string;
  imageURL: string;
}

export interface Decor {
  id: number;
  imageURL: string;
}

export interface ProductDetails {
  id: number;
  title: string;
  mainImageURL: string;
  description: string;
  fillings: Filling[];
  decors: Decor[];
}
