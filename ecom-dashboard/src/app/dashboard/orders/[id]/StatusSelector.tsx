'use client';

import {
  Select,
  SelectIcon,
  SelectInput,
  SelectTrigger,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem
} from '@/components/ui/select';
import {updateOrderStatus} from './actions'

const statuses =[
    {
        label: 'New',
        value: 'New'
    },
    {
        label: 'Payed',
        value: 'Payed'
    },
    {
        label: 'Shipped',
        value: 'Shipped'
    },
    {
        label: 'Delivered',
        value: 'Delivered'
    }
]


export default function StatusSelector({status, id}: {status:string, id: number }) {
  return (
    <Select defaultValue={status} onValueChange={(value) => updateOrderStatus(id, value)}>
      <SelectTrigger variant='underlined' size="sm">
        <SelectInput placeholder="Select option" className="flex-1 text-gray-400" />
        <SelectIcon className="mr-3" />
      </SelectTrigger>
      <SelectPortal>
          <SelectBackdrop />
          <SelectContent>
            <SelectDragIndicatorWrapper>
              <SelectDragIndicator />
            </SelectDragIndicatorWrapper>
            {statuses.map((status) => (
                <SelectItem key={status.value} label={status.label} value={status.value}/>
            ))}
          </SelectContent>
        </SelectPortal>
    </Select>
  );
}
