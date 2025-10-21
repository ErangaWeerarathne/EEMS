export interface User {
  id: number;
  username: string;
  fullName: string;
  role: string;
  location: string;
  createdAt: string;
  isActive: boolean;
}

export interface EquipmentCategory {
  id: number;
  name: string;
  description: string;
  parentCategoryId: number | null;
  parentCategory?: EquipmentCategory;
  subCategories: EquipmentCategory[];
}

export interface Equipment {
  id: number;
  serialNumber: string;
  make: string;
  model: string;
  frequencyBand: string;
  outputPower: number;
  procurementFileNo: string;
  procurementFileDate: string;
  price: number;
  qciDate: string;
  warrantyExpiryDate: string;
  security: string;
  type: string;
  initialInstalledLocation: string;
  initialInstalledDate: string;
  presentLocation: string;
  presentInstalledDate: string;
  equipmentStatus: string;
  g47Grade: string;
  g47ReferenceNo: string;
  remarks: string;
  categoryId: number;
  category: EquipmentCategory;
  createdById: number;
  createdBy: User;
  createdAt: string;
  isG47: boolean;
  requiresApproval: boolean;
  isApproved: boolean;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  fullName: string;
  role: string;
  location: string;
}