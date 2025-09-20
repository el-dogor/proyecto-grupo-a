import { from } from "rxjs";
import { EquipmentStatus, EquipmentType } from "../../core/domain/models/equipments.models"

export interface EquipmentDTO {
 id: string;
 assetTag: string;
 serialNumber: string;
 model: string;
 type: EquipmentType;
 status: EquipmentStatus;
 locationId: string;
 purchaseDate: Date | string;
 warrantyEnd: Date | string;
 metadata: Record<string, unknown> | Map<string, unknown>;
}