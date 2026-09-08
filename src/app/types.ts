export interface ServiceCategory {
  id: string;
  name: string;
  badge: string;
  description: string;
  startingPrice: string;
  icon: string;
  formats: FormatOption[];
  papers: PaperType[];
  bindings: BindingOption[];
  basePerPageBlackWhite: number;
  basePerPageColor: number;
}

export interface FormatOption {
  id: string;
  name: string;
  dimensions: string;
  priceMultiplier: number;
}

export interface PaperType {
  id: string;
  name: string;
  weight: string;
  description: string;
  extraPerSheet: number;
}

export interface BindingOption {
  id: string;
  name: string;
  description: string;
  pricePerCopy: number;
  icon: string;
}

export interface QuoteConfig {
  serviceId: string;
  formatId: string;
  paperId: string;
  bindingId: string;
  colorMode: 'bw' | 'color' | 'mixed';
  sides: 'single' | 'double';
  orientation: 'vertical' | 'horizontal';
  pages: number;
  bwPages: number;
  colorPages: number;
  forceBw: boolean;
  twoPerPage: boolean;
  isA3: boolean;
  isCartoncino: boolean;
  servizioFile: boolean;
  copies: number;
  extraCost: number;
  graficaCost: number;
  acconto: number;
  deliveryOption: 'standard' | 'express' | 'pickup';
  clientNotes: string;
}

export interface QuoteCalculation {
  sheetsPerCopy: number;
  totalSheets: number;
  totalPagePrints: number;
  printCost: number;
  totBw: number;
  totCol: number;
  cartoncinoCost: number;
  bindingCost: number;
  discount: number;
  deliveryCost: number;
  extraCost: number;
  graficaCost: number;
  servizioFileCost: number;
  acconto: number;
  netTotal: number;
  balance: number;
  vatAmount: number;
  grossTotal: number;
  unitCostPerCopy: number;
  colUnitPrice: number;
  isColorBulkApplied: boolean;
  singleCopyPrintCost: number;
  bindThreshold: number;
  isBindFree: boolean;
  isFreeBindingApplied: boolean;
  remainingForFreeBind: number;
  saldo: number;
}

export interface UploadedFileDraft {
  name: string;
  size: number;
  type: string;
  pageCountEstimate: number;
  status: 'validating' | 'ready' | 'error';
  progress: number;
  totalPages?: number;
  bwPages?: number;
  colorPages?: number;
  detectedFormat?: 'A4' | 'A3' | 'Altro';
  thumbnail?: string;
  errorMessage?: string;
}

export interface QuoteRequestSubmission {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  notes?: string;
  serviceName: string;
  config: QuoteConfig;
  calculation: QuoteCalculation;
  fileName?: string;
}
