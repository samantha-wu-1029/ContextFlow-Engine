# ListDocumentsResponse

## Example Usage

```typescript
import { ListDocumentsResponse } from "@mistralai/mistralai/models/components";

let value: ListDocumentsResponse = {
  pagination: {
    totalItems: 973654,
    totalPages: 468957,
    currentPage: 763380,
    pageSize: 154750,
    hasMore: true,
  },
  data: [],
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               ^ Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `pagination`                                                           | [components.PaginationInfo](../../models/components/paginationinfo.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `data `                                                                 | [components.Document](../../models/components/document.md)[]           | :heavy_check_mark:                                                     | N/A                                                                    |