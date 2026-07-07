"use client";

import * as React from "react";
import { Building2, Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/cn";
import { placeholderCompanies, type Company } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

/**
 * CompanySelector — PLACEHOLDER company/tenant switcher for the navbar.
 *
 * Uses local state and static placeholder data only. When multi-company support
 * lands on the backend, wire this to the real tenant list + selection API
 * without changing its position in the navbar.
 */
export function CompanySelector({
  companies = placeholderCompanies,
}: {
  companies?: Company[];
}) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<Company | undefined>(
    companies[0]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          role="combobox"
          aria-expanded={open}
          aria-label="Select company"
          className="max-w-[12rem] justify-between gap-2"
        >
          <span className="flex items-center gap-2 truncate">
            <Building2 className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{selected?.name ?? "Select company"}</span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[14rem] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search company…" />
          <CommandList>
            <CommandEmpty>No company found.</CommandEmpty>
            <CommandGroup>
              {companies.map((company) => (
                <CommandItem
                  key={company.id}
                  value={company.name}
                  onSelect={() => {
                    setSelected(company);
                    setOpen(false);
                  }}
                >
                  <Building2 className="size-4 text-muted-foreground" />
                  <span className="flex-1 truncate">{company.name}</span>
                  <Check
                    className={cn(
                      "size-4",
                      selected?.id === company.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
