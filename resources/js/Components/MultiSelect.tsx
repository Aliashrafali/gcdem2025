import { Check } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Input } from "./../Components/ui/input";
import { cn } from "../lib/utils";
import { Command, CommandGroup, CommandItem, CommandList } from "./ui/command";

interface TagProps {
    style?: React.CSSProperties;
}

const MultiSelect = ({
    apiEndpoint,
    onTagsChange,
    defaultTags,
    tagProps = {} as TagProps,
}) => {
    const [tags, setTags] = useState([]);
    const [suggestions, setSuggestions] = useState([]);
    const [filterSuggestions, setFilterSuggestions] = useState([]);
    const [inputValue, setInputValue] = useState("");


    const commandList = useRef(null);
    const inputField = useRef(null);

    // Fetch suggestions from API
    useEffect(() => {
        const fetchSuggestions = async () => {
            try {
                const response = await fetch(apiEndpoint);
                const data = await response.json();
                setSuggestions(data); // Assumes the API returns an array of strings
            } catch (error) {
                console.error("Error fetching tags:", error);
            }
        };
        if (defaultTags) {
            setTags(defaultTags.map((tag) => tag.name));
        }
        fetchSuggestions();
    }, [apiEndpoint, defaultTags]);

    // Add a tag
    const addTag = (tag: any) => {
        if (!tags.includes(tag)) {
            const updatedTags = [...tags, tag];
            setTags(updatedTags);
            onTagsChange(updatedTags); // Notify parent
        }
        setInputValue("");
    };

    // Remove a tag
    const removeTag = (tag: any) => {
        const updatedTags = tags.filter((t) => t !== tag);
        setTags(updatedTags);
        onTagsChange(updatedTags); // Notify parent
    };

    // Handle input key events
    const handleKeyDown = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            commandList.current.focus();
        } else if (e.key === "Enter" && e.target.value.trim() !== "") {
            e.preventDefault();
            if (filterSuggestions.length === 0) {
                addTag(e.target.value.trim());
                setInputValue(""); // Clear the input value
            } else {
            }
        } else if (inputValue.trim() !== "") {
            // suggestions = [];
        }
    };
    const toTitleCase = (str) => {
        return str.replace(/\w\S*/g, (txt) => {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        });
      };
    // Handle suggestion click
    const handleSuggestionClick = (suggestion) => {
        // console.log("Suggestion Clicked:", suggestion);
        addTag(suggestion.name);
        setInputValue(""); // Clear the input value
        setFilterSuggestions([]);
        inputField.current.focus();
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value); // Update input value state
        if (e.target.value.trim() !== "") {
            const filterSuggestions = suggestions.filter((suggestion) =>
                suggestion.name
                    .toLowerCase()
                    .includes(e.target.value.toLowerCase())
            );
            setFilterSuggestions(filterSuggestions);
        } else {
            setFilterSuggestions([]);
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            {/* Tags Display */}
            {tags.map((tag, index) => (
                <div
                    key={index}
                    className="flex items-center gap-1 bg-gray-200 rounded-md px-2 py-1 text-sm"
                    style={{
                        ...tagProps.style, // Custom styles from parent
                    }}
                >
                    {tag}
                    <span
                        style={{ marginLeft: "5px", cursor: "pointer" }}
                        onClick={() => removeTag(tag)}
                    >
                        ×
                    </span>
                </div>
            ))}

            <Input
            ref={ inputField }
                placeholder="Enter Tags..."
                value={inputValue} // Bind input value to state
                onKeyDown={(e) => handleKeyDown(e)}
                onChange={(e) => {
                    setInputValue(e.target.value); // Update input value state
                    handleInputChange(e);
                }}
            />
            <Command
                ref={commandList}
                className="rounded-lg w-full relative z-20 overflow-visible"
            >
                {filterSuggestions.length > 0 && (
                    <CommandList className="border rounded absolute bg-white top-0 w-full">
                        {/* <CommandEmpty>No framework found.</CommandEmpty> */}
                        {/* {inputValue.trim() !== "" && ( */}
                        <CommandGroup>
                            {filterSuggestions.map((suggestion) => (
                                <CommandItem
                                    key={suggestion.name}
                                    value={suggestion.name}
                                    onSelect={() => {
                                        if (filterSuggestions.length > 0) {
                                            handleSuggestionClick(suggestion);
                                        }
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            name === suggestion.name
                                                ? "opacity-100"
                                                : "opacity-0"
                                        )}
                                    />
                                    {suggestion.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        {/* )} */}
                    </CommandList>
                )}
            </Command>
        </div>
    );
};

export default MultiSelect;
