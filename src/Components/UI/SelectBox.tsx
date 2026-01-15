import {
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { ChevronDown, Check } from "lucide-react";
import { SelectCategoryOptions } from "../../Data";
import type { ISelectBoxOption } from "../../Interfaces";

interface IProps {
  onSelectionChange: (option: ISelectBoxOption | null) => void;
  selectedCategory: ISelectBoxOption | null;
  label?: string;
  placeholder?: string;
}

export default function SelectBox({
  onSelectionChange,
  selectedCategory,
  label = "Select a category",
  placeholder = "Choose a category...",
}: IProps) {
  return (
    <Listbox value={selectedCategory} onChange={onSelectionChange}>
      <ListboxButton
        as={Label}
        className="text-md font-semibold text-gray-900 cursor-pointer"
      >
        {label}
      </ListboxButton>
      <div className="relative mt-1">
        <ListboxButton
          className="grid w-full cursor-pointer grid-cols-1 rounded-md bg-white py-2 px-3 text-left 
                    text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus-visible:outline-2 
                    focus-visible:-outline-offset-2 focus-visible:outline-indigo-600 shadow-sm sm:text-sm/6"
        >
          <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
            {selectedCategory ? (
              <>
                {selectedCategory.imageURL ? (
                  <img
                    alt={selectedCategory.name}
                    src={selectedCategory.imageURL}
                    className="size-5 shrink-0 rounded-full bg-gray-100"
                  />
                ) : (
                  <span className="text-gray-400">{placeholder}</span>
                )}
                <span className="block truncate">{selectedCategory.name}</span>
              </>
            ) : (
              <span className="block truncate text-gray-500">
                {placeholder}
              </span>
            )}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="col-start-1 row-start-1 size-5 self-center justify-self-end text-gray-500 sm:size-4"
          />
        </ListboxButton>

        <ListboxOptions
          transition
          className="absolute z-10 bottom-full mb-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 
                    text-base shadow-lg outline-1 outline-black/5 data-leave:transition data-leave:duration-100 
                    data-leave:ease-in data-closed:data-leave:opacity-0 sm:text-sm"
        >
          {SelectCategoryOptions.map((option) => (
            <ListboxOption
              key={option.id}
              value={option}
              className="group relative cursor-default py-2 pr-9 pl-3 text-gray-900 select-none 
                      data-focus:bg-indigo-600 data-focus:text-white data-focus:outline-hidden"
            >
              <div className="flex items-center">
                <img
                  alt=""
                  src={option.imageURL}
                  className="size-5 shrink-0 rounded-full"
                />
                <span className="ml-3 block truncate font-normal group-data-selected:font-semibold">
                  {option.name}
                </span>
              </div>

              <span
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 
                          group-not-data-selected:hidden group-data-focus:text-white"
              >
                <Check aria-hidden="true" className="size-5" />
              </span>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}
