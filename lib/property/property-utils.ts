
import { PropertyType, OperationType, PropertyStatus } from '@/types/property'

export function getPropertyLabel(type: PropertyType, operation: OperationType) {
  return `${type} · ${operation}`
}

export function isRental(operation: OperationType) {
  return operation !== PropertyStatus.SALE
}
