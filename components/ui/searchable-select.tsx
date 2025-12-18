"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Check } from "lucide-react";

// Define TypeScript interfaces for props
interface Option {
  value?: string;
  name?: string;
  label?: string;
  id?: string | number;
}

interface SearchableSelectProps {
  options?: Option[];
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  searchPlaceholder?: string;
}

export function SearchableSelect({
  options = [],
  value,
  onValueChange,
  placeholder = "Search and select...",
  disabled = false,
  className = "",
  searchPlaceholder = "Type to search...",
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredOptions, setFilteredOptions] = useState<Option[]>(options);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Normalize text for case-insensitive matching and broader searchability
  const normalize = (text?: string | number) =>
    (text ?? "")
      .toString()
      .toLowerCase()
      .trim();

  // Update filtered options when options prop changes
  useEffect(() => {
    setFilteredOptions(options);
  }, [options]);

  // Filter options based on search term (matches label, name, value, or id)
  useEffect(() => {
    const term = normalize(searchTerm);
    
    // If search term is empty, show all options
    if (!term) {
      setFilteredOptions(options);
      return;
    }
    
    // Filter options - check if search term appears in any field
    const filtered = options.filter((option) => {
      const labelText = normalize(option.label);
      const nameText = normalize(option.name);
      const valueText = normalize(option.value);
      const idText = normalize(option.id);
      
      // Check if search term appears in any of the fields
      return (
        labelText.includes(term) ||
        nameText.includes(term) ||
        valueText.includes(term) ||
        idText.includes(term)
      );
    });
    setFilteredOptions(filtered);
  }, [searchTerm, options]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle option selection
  const handleSelect = (option: Option) => {
    const optionValue = option.value || option.name || "";
    onValueChange(optionValue);
    setIsOpen(false);
    setSearchTerm("");
  };

  // Toggle dropdown visibility
  const handleToggle = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  // Find the selected option
  const selectedOption = options.find((option) => {
    const optVal = option.value || option.name || "";
    return optVal === value;
  });

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button
        type="button"
        variant="outline"
        onClick={handleToggle}
        disabled={disabled}
        className={`w-full justify-between text-left font-normal focus:ring-primary focus:border-primary ${
          !value ? "text-muted-foreground" : ""
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <span className="truncate">
          {selectedOption ? (selectedOption.label || selectedOption.name) : placeholder}
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </Button>

      {isOpen && (
        <Card className="absolute z-50 w-full mt-1 max-h-64 overflow-hidden shadow-lg">
          <div className="p-2 border-b">
            <Input
              ref={inputRef}
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="p-2 text-sm text-muted-foreground text-center">
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => {
                const optionValue = option.value || option.name || "";
                const optionLabel = option.label || option.name || optionValue;
                return (
                  <button
                    key={
                      option.id ||
                      option.value ||
                      option.name ||
                      optionLabel
                    }
                    type="button"
                    onClick={() => handleSelect(option)}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground flex items-center justify-between ${
                      value === optionValue
                        ? "bg-accent text-accent-foreground"
                        : ""
                    }`}
                  >
                    <span>{optionLabel}</span>
                    {value === optionValue && <Check className="h-4 w-4" />}
                  </button>
                );
              })
            )}
          </div>
        </Card>
      )}
    </div>
  );
}