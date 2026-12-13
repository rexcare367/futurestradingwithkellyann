"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

type Props = {
  total: number
  page: number
  pageSize: number
  pageSizes: number[]
  onPage: (page: number) => void
  onPageSize: (size: number) => void
  className?: string
}

export function Pager({ total, page, pageSize, pageSizes, onPage, onPageSize, className }: Props) {
  if (total === 0) return null
  const pages = Math.ceil(total / pageSize)
  const numbers = Array.from({ length: pages }, (_, i) => i).filter(
    (i) => i === 0 || i === pages - 1 || Math.abs(i - page) <= 1,
  )
  return (
    <nav aria-label="Pagination" className={cn("flex flex-wrap items-center justify-between gap-4", className)}>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Select value={String(pageSize)} onValueChange={(value) => onPageSize(Number(value))}>
          <SelectTrigger size="sm" aria-label="Rows per page" className="bg-card"><SelectValue /></SelectTrigger>
          <SelectContent>
            {pageSizes.map((size) => <SelectItem key={size} value={String(size)}>{size} per page</SelectItem>)}
            <SelectItem value="1000">All</SelectItem>
          </SelectContent>
        </Select>
        <span>Showing {page * pageSize + 1} to {Math.min(total, (page + 1) * pageSize)} of {total}</span>
      </div>
      {pages > 1 && (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Previous page" disabled={page === 0} onClick={() => onPage(page - 1)}>
            <ChevronLeft />
          </Button>
          {numbers.map((number, i) => (
            <span key={number} className="flex items-center gap-1">
              {i > 0 && number - numbers[i - 1] > 1 && <span className="px-1 text-muted-foreground">…</span>}
              <Button
                variant={number === page ? "default" : "ghost"}
                size="icon"
                aria-label={`Page ${number + 1}`}
                aria-current={number === page ? "page" : undefined}
                onClick={() => onPage(number)}
              >
                {number + 1}
              </Button>
            </span>
          ))}
          <Button variant="ghost" size="icon" aria-label="Next page" disabled={page === pages - 1} onClick={() => onPage(page + 1)}>
            <ChevronRight />
          </Button>
        </div>
      )}
    </nav>
  )
}
