export type WatchItem = {
  id: number;
  brand: string;
  title: string;
  modelName: string;   // 예: 116233, 15500
  modelLine: string;   // 예: 데이저스트, 로얄오크
  dialColor: string;
  bezel: string;
  band: string;
  indexType: string;
  year: string;
  contents: string;
  price: string;
  uploadedAt: string;
  status?: string;
  memo?: string;
  imageUrl?: string;
};